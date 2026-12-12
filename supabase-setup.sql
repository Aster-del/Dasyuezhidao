-- ============================================================
-- 明明德現炒美食 點餐網站：Supabase 一次性設定
-- 用法：Supabase 後台 → SQL Editor → New query → 貼上全部 → Run
-- 只需執行一次；重複執行也安全（不會重複建菜單）。
-- 本檔不含任何金鑰。
-- ============================================================

-- 1) 訂單欄位與狀態（含 ready 可取餐）
alter table public.orders add column if not exists order_type text not null default 'dine_in';
alter table public.orders add column if not exists table_number text not null default '';
alter table public.orders add column if not exists customer_ip text not null default '';
alter table public.orders add column if not exists status text not null default 'pending';
alter table public.orders drop constraint if exists orders_status_check;
alter table public.orders add constraint orders_status_check
  check (status in ('pending','preparing','ready','completed','cancelled'));

-- 2) 開啟 RLS
alter table public.categories enable row level security;
alter table public.dishes enable row level security;
alter table public.option_groups enable row level security;
alter table public.option_choices enable row level security;
alter table public.dish_option_groups enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_item_options enable row level security;

-- 3) 權限：顧客（anon）只能讀菜單、送出訂單；不能讀任何人的訂單
revoke all on public.orders, public.order_items, public.order_item_options from anon;
grant select on public.categories, public.dishes, public.option_groups, public.option_choices, public.dish_option_groups to anon;
grant insert on public.orders, public.order_items, public.order_item_options to anon;
grant select, insert, update, delete on public.categories, public.dishes, public.option_groups,
  public.option_choices, public.dish_option_groups, public.orders, public.order_items,
  public.order_item_options to authenticated;

-- 4) RLS 政策（先刪同名再建，可重複執行）
drop policy if exists "menu_read_anyone" on public.categories;
create policy "menu_read_anyone" on public.categories for select using (true);
drop policy if exists "menu_read_anyone" on public.dishes;
create policy "menu_read_anyone" on public.dishes for select using (true);
drop policy if exists "menu_read_anyone" on public.option_groups;
create policy "menu_read_anyone" on public.option_groups for select using (true);
drop policy if exists "menu_read_anyone" on public.option_choices;
create policy "menu_read_anyone" on public.option_choices for select using (true);
drop policy if exists "menu_read_anyone" on public.dish_option_groups;
create policy "menu_read_anyone" on public.dish_option_groups for select using (true);

drop policy if exists "orders_insert_anyone" on public.orders;
create policy "orders_insert_anyone" on public.orders for insert with check (true);
drop policy if exists "order_items_insert_anyone" on public.order_items;
create policy "order_items_insert_anyone" on public.order_items for insert with check (true);
drop policy if exists "order_item_options_insert_anyone" on public.order_item_options;
create policy "order_item_options_insert_anyone" on public.order_item_options for insert with check (true);

drop policy if exists "admin_all" on public.categories;
create policy "admin_all" on public.categories for all to authenticated using (true) with check (true);
drop policy if exists "admin_all" on public.dishes;
create policy "admin_all" on public.dishes for all to authenticated using (true) with check (true);
drop policy if exists "admin_all" on public.option_groups;
create policy "admin_all" on public.option_groups for all to authenticated using (true) with check (true);
drop policy if exists "admin_all" on public.option_choices;
create policy "admin_all" on public.option_choices for all to authenticated using (true) with check (true);
drop policy if exists "admin_all" on public.dish_option_groups;
create policy "admin_all" on public.dish_option_groups for all to authenticated using (true) with check (true);
drop policy if exists "admin_all" on public.orders;
create policy "admin_all" on public.orders for all to authenticated using (true) with check (true);
drop policy if exists "admin_all" on public.order_items;
create policy "admin_all" on public.order_items for all to authenticated using (true) with check (true);
drop policy if exists "admin_all" on public.order_item_options;
create policy "admin_all" on public.order_item_options for all to authenticated using (true) with check (true);

-- 5) 後台即時通知
do $$
begin
  if not exists (select 1 from pg_publication_tables
                 where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'orders') then
    alter publication supabase_realtime add table public.orders;
  end if;
end $$;

-- 6) 電話查詢訂單 RPC（security definer：只回傳該電話今天訂單的必要欄位）
create or replace function public.lookup_orders_by_phone(p_phone text)
returns jsonb
language sql
security definer
set search_path = public
as $$
  select coalesce(jsonb_agg(o order by o.created_at desc), '[]'::jsonb)
  from (
    select ord.id, ord.status, ord.order_type, ord.table_number,
           ord.total_price, ord.payment_method, ord.created_at,
           coalesce((
             select jsonb_agg(jsonb_build_object(
                      'dish_name', oi.dish_name,
                      'quantity', oi.quantity,
                      'note', oi.note,
                      'options', coalesce((
                        select jsonb_agg(oio.choice_label order by oio.choice_label)
                        from public.order_item_options oio
                        where oio.order_item_id = oi.id), '[]'::jsonb)
                    ) order by oi.dish_name)
             from public.order_items oi where oi.order_id = ord.id), '[]'::jsonb) as items
    from public.orders ord
    where ord.customer_phone = regexp_replace(p_phone, '\D', '', 'g')
      and (ord.created_at at time zone 'Asia/Taipei')::date
          = (now() at time zone 'Asia/Taipei')::date
  ) o;
$$;
revoke all on function public.lookup_orders_by_phone(text) from public;
grant execute on function public.lookup_orders_by_phone(text) to anon, authenticated;

-- 7) 真實菜單 seed（固定 id，可重複執行）
insert into public.categories (id, name, sort_order) values
('00000000-0000-4000-8000-000000000001','快炒類',1),
('00000000-0000-4000-8000-000000000002','飯類',2),
('00000000-0000-4000-8000-000000000003','麵類',3),
('00000000-0000-4000-8000-000000000004','涼拌類',4),
('00000000-0000-4000-8000-000000000005','湯類',5)
on conflict (id) do update set name = excluded.name, sort_order = excluded.sort_order;

insert into public.dishes (id, category_id, name, price, dish_type, is_available, sort_order) values
('00000000-0000-4000-8000-000000001001','00000000-0000-4000-8000-000000000001','炒青菜',60,'other',true,1),
('00000000-0000-4000-8000-000000001002','00000000-0000-4000-8000-000000000001','炒水蓮',120,'other',true,2),
('00000000-0000-4000-8000-000000001003','00000000-0000-4000-8000-000000000001','炒娃娃菜',170,'other',true,3),
('00000000-0000-4000-8000-000000001004','00000000-0000-4000-8000-000000000001','菜瓜炒蛤仔',150,'other',true,4),
('00000000-0000-4000-8000-000000001005','00000000-0000-4000-8000-000000000001','貴竹筍炒肉絲',140,'other',true,5),
('00000000-0000-4000-8000-000000001006','00000000-0000-4000-8000-000000000001','山苦瓜炒塩蛋',140,'other',true,6),
('00000000-0000-4000-8000-000000001007','00000000-0000-4000-8000-000000000001','菜脯蛋',80,'other',true,7),
('00000000-0000-4000-8000-000000001008','00000000-0000-4000-8000-000000000001','蔥仔蛋',80,'other',true,8),
('00000000-0000-4000-8000-000000001009','00000000-0000-4000-8000-000000000001','魚香煎蛋',120,'other',true,9),
('00000000-0000-4000-8000-000000001010','00000000-0000-4000-8000-000000000001','蝦仁煎蛋',150,'other',true,10),
('00000000-0000-4000-8000-000000001011','00000000-0000-4000-8000-000000000001','蚵仔煎蛋',160,'other',true,11),
('00000000-0000-4000-8000-000000001012','00000000-0000-4000-8000-000000000001','滑蛋蝦仁',150,'other',true,12),
('00000000-0000-4000-8000-000000001013','00000000-0000-4000-8000-000000000001','滑蛋牛肉',180,'other',true,13),
('00000000-0000-4000-8000-000000001014','00000000-0000-4000-8000-000000000001','宮保皮蛋',140,'other',true,14),
('00000000-0000-4000-8000-000000001015','00000000-0000-4000-8000-000000000001','三杯皮蛋',180,'other',true,15),
('00000000-0000-4000-8000-000000001016','00000000-0000-4000-8000-000000000001','麻油煎蛋',110,'other',true,16),
('00000000-0000-4000-8000-000000001017','00000000-0000-4000-8000-000000000001','麻油豬肝',140,'other',true,17),
('00000000-0000-4000-8000-000000001018','00000000-0000-4000-8000-000000000001','蝦卷',140,'other',true,18),
('00000000-0000-4000-8000-000000001019','00000000-0000-4000-8000-000000000001','生炒蝦仁',190,'other',true,19),
('00000000-0000-4000-8000-000000001020','00000000-0000-4000-8000-000000000001','白蒸蝦(時價)',220,'other',true,20),
('00000000-0000-4000-8000-000000001021','00000000-0000-4000-8000-000000000001','塩酥蝦(時價)',220,'other',true,21),
('00000000-0000-4000-8000-000000001022','00000000-0000-4000-8000-000000000001','鳳梨蝦球',300,'other',true,22),
('00000000-0000-4000-8000-000000001023','00000000-0000-4000-8000-000000000001','蚵仔酥',190,'other',true,23),
('00000000-0000-4000-8000-000000001024','00000000-0000-4000-8000-000000000001','蔭司蚵',190,'other',true,24),
('00000000-0000-4000-8000-000000001025','00000000-0000-4000-8000-000000000001','蒜泥鮮蚵',190,'other',true,25),
('00000000-0000-4000-8000-000000001026','00000000-0000-4000-8000-000000000001','麻婆豆腐',130,'other',true,26),
('00000000-0000-4000-8000-000000001027','00000000-0000-4000-8000-000000000001','紅燒豆腐',140,'other',true,27),
('00000000-0000-4000-8000-000000001028','00000000-0000-4000-8000-000000000001','鐵板豆腐',140,'other',true,28),
('00000000-0000-4000-8000-000000001029','00000000-0000-4000-8000-000000000001','生炒牛肉',190,'other',true,29),
('00000000-0000-4000-8000-000000001030','00000000-0000-4000-8000-000000000001','蔥爆牛肉',190,'other',true,30),
('00000000-0000-4000-8000-000000001031','00000000-0000-4000-8000-000000000001','宮保牛肉',190,'other',true,31),
('00000000-0000-4000-8000-000000001032','00000000-0000-4000-8000-000000000001','牛肉粉絲煲',220,'other',true,32),
('00000000-0000-4000-8000-000000001033','00000000-0000-4000-8000-000000000001','鐵板牛肉',200,'other',true,33),
('00000000-0000-4000-8000-000000001034','00000000-0000-4000-8000-000000000001','生炒羊肉',170,'other',true,34),
('00000000-0000-4000-8000-000000001035','00000000-0000-4000-8000-000000000001','蔥爆羊肉',170,'other',true,35),
('00000000-0000-4000-8000-000000001036','00000000-0000-4000-8000-000000000001','宮保羊肉',170,'other',true,36),
('00000000-0000-4000-8000-000000001037','00000000-0000-4000-8000-000000000001','鐵板羊肉',190,'other',true,37),
('00000000-0000-4000-8000-000000001038','00000000-0000-4000-8000-000000000001','三杯雞',280,'other',true,38),
('00000000-0000-4000-8000-000000001039','00000000-0000-4000-8000-000000000001','宮保雞丁',180,'other',true,39),
('00000000-0000-4000-8000-000000001040','00000000-0000-4000-8000-000000000001','果香雞丁',180,'other',true,40),
('00000000-0000-4000-8000-000000001041','00000000-0000-4000-8000-000000000001','鐵板雞柳',190,'other',true,41),
('00000000-0000-4000-8000-000000001042','00000000-0000-4000-8000-000000000001','左宗棠雞',210,'other',true,42),
('00000000-0000-4000-8000-000000001043','00000000-0000-4000-8000-000000000001','糖醋豬柳',200,'other',true,43),
('00000000-0000-4000-8000-000000001044','00000000-0000-4000-8000-000000000001','薑絲炒豬肚',160,'other',true,44),
('00000000-0000-4000-8000-000000001045','00000000-0000-4000-8000-000000000001','炒山猪肉',180,'other',true,45),
('00000000-0000-4000-8000-000000001046','00000000-0000-4000-8000-000000000001','鐵板松板豬',280,'other',true,46),
('00000000-0000-4000-8000-000000001047','00000000-0000-4000-8000-000000000001','糖醋魚',270,'other',true,47),
('00000000-0000-4000-8000-000000001048','00000000-0000-4000-8000-000000000001','胡椒淋魚',270,'other',true,48),
('00000000-0000-4000-8000-000000001049','00000000-0000-4000-8000-000000000001','豆瓣魚',270,'other',true,49),
('00000000-0000-4000-8000-000000001050','00000000-0000-4000-8000-000000000001','清蒸鱸魚(時價)',280,'other',true,50),
('00000000-0000-4000-8000-000000001051','00000000-0000-4000-8000-000000000001','生炒鱔魚',240,'other',true,51),
('00000000-0000-4000-8000-000000001052','00000000-0000-4000-8000-000000000001','生炒花枝',200,'other',true,52),
('00000000-0000-4000-8000-000000001053','00000000-0000-4000-8000-000000000001','蜜汁花枝',200,'other',true,53),
('00000000-0000-4000-8000-000000001054','00000000-0000-4000-8000-000000000001','鐵板花枝',200,'other',true,54),
('00000000-0000-4000-8000-000000001055','00000000-0000-4000-8000-000000000001','炒三鮮',200,'other',true,55),
('00000000-0000-4000-8000-000000001056','00000000-0000-4000-8000-000000000001','炒蛤仔',160,'other',true,56),
('00000000-0000-4000-8000-000000001057','00000000-0000-4000-8000-000000000001','炒螺肉',170,'other',true,57),
('00000000-0000-4000-8000-000000001058','00000000-0000-4000-8000-000000000001','客家小炒',150,'other',true,58),
('00000000-0000-4000-8000-000000001059','00000000-0000-4000-8000-000000000001','丁香花生',170,'other',true,59),
('00000000-0000-4000-8000-000000001060','00000000-0000-4000-8000-000000000001','蜜汁龍珠',180,'other',true,60),
('00000000-0000-4000-8000-000000001061','00000000-0000-4000-8000-000000000001','香酥龍珠',150,'other',true,61),
('00000000-0000-4000-8000-000000001062','00000000-0000-4000-8000-000000000002','白飯',15,'rice',true,62),
('00000000-0000-4000-8000-000000001063','00000000-0000-4000-8000-000000000002','荷包蛋',15,'rice',true,63),
('00000000-0000-4000-8000-000000001064','00000000-0000-4000-8000-000000000002','滷肉飯(小)',40,'rice',true,64),
('00000000-0000-4000-8000-000000001065','00000000-0000-4000-8000-000000000002','滷肉飯(大)',55,'rice',true,65),
('00000000-0000-4000-8000-000000001066','00000000-0000-4000-8000-000000000002','肉絲蛋炒飯',80,'rice',true,66),
('00000000-0000-4000-8000-000000001067','00000000-0000-4000-8000-000000000002','培根蛋炒飯',85,'rice',true,67),
('00000000-0000-4000-8000-000000001068','00000000-0000-4000-8000-000000000002','蝦仁蛋炒飯',85,'rice',true,68),
('00000000-0000-4000-8000-000000001069','00000000-0000-4000-8000-000000000002','鮭魚炒飯',90,'rice',true,69),
('00000000-0000-4000-8000-000000001070','00000000-0000-4000-8000-000000000002','櫻花蝦蛋炒飯',85,'rice',true,70),
('00000000-0000-4000-8000-000000001071','00000000-0000-4000-8000-000000000002','沙茶牛肉炒飯',95,'rice',true,71),
('00000000-0000-4000-8000-000000001072','00000000-0000-4000-8000-000000000002','沙茶羊肉炒飯',95,'rice',true,72),
('00000000-0000-4000-8000-000000001073','00000000-0000-4000-8000-000000000002','沙茶牛肉燴飯',95,'rice',true,73),
('00000000-0000-4000-8000-000000001074','00000000-0000-4000-8000-000000000002','沙茶羊肉燴飯',95,'rice',true,74),
('00000000-0000-4000-8000-000000001075','00000000-0000-4000-8000-000000000002','沙茶雞排燴飯',120,'rice',true,75),
('00000000-0000-4000-8000-000000001076','00000000-0000-4000-8000-000000000002','海鮮粥',100,'rice',true,76),
('00000000-0000-4000-8000-000000001077','00000000-0000-4000-8000-000000000002','蛋炒飯',75,'rice',true,77),
('00000000-0000-4000-8000-000000001078','00000000-0000-4000-8000-000000000003','肉絲炒麵',85,'noodle',true,78),
('00000000-0000-4000-8000-000000001079','00000000-0000-4000-8000-000000000003','什錦炒麵',90,'noodle',true,79),
('00000000-0000-4000-8000-000000001100','00000000-0000-4000-8000-000000000003','什錦湯麵',90,'noodle',true,80),
('00000000-0000-4000-8000-000000001080','00000000-0000-4000-8000-000000000003','炒烏龍麵',85,'noodle',true,81),
('00000000-0000-4000-8000-000000001081','00000000-0000-4000-8000-000000000003','蛤仔炒麵',85,'noodle',true,82),
('00000000-0000-4000-8000-000000001082','00000000-0000-4000-8000-000000000003','炒米粉',85,'noodle',true,83),
('00000000-0000-4000-8000-000000001083','00000000-0000-4000-8000-000000000003','花枝炒麵',95,'noodle',true,84),
('00000000-0000-4000-8000-000000001084','00000000-0000-4000-8000-000000000003','蝦仁炒麵',95,'noodle',true,85),
('00000000-0000-4000-8000-000000001085','00000000-0000-4000-8000-000000000003','沙茶牛肉麵',95,'noodle',true,86),
('00000000-0000-4000-8000-000000001086','00000000-0000-4000-8000-000000000003','沙茶羊肉麵',95,'noodle',true,87),
('00000000-0000-4000-8000-000000001087','00000000-0000-4000-8000-000000000003','沙茶牛肉米粉',95,'noodle',true,88),
('00000000-0000-4000-8000-000000001101','00000000-0000-4000-8000-000000000003','沙茶羊肉米粉',95,'noodle',true,89),
('00000000-0000-4000-8000-000000001088','00000000-0000-4000-8000-000000000003','鮮蚵炒麵',105,'noodle',true,90),
('00000000-0000-4000-8000-000000001089','00000000-0000-4000-8000-000000000003','鱔魚麵',140,'noodle',true,91),
('00000000-0000-4000-8000-000000001090','00000000-0000-4000-8000-000000000004','皮蛋豆腐',40,'other',true,92),
('00000000-0000-4000-8000-000000001091','00000000-0000-4000-8000-000000000004','五味魷魚',90,'other',true,93),
('00000000-0000-4000-8000-000000001092','00000000-0000-4000-8000-000000000004','生蚵',170,'other',true,94),
('00000000-0000-4000-8000-000000001093','00000000-0000-4000-8000-000000000005','蛤仔湯',50,'other',true,95),
('00000000-0000-4000-8000-000000001094','00000000-0000-4000-8000-000000000005','蚵仔湯',70,'other',true,96),
('00000000-0000-4000-8000-000000001095','00000000-0000-4000-8000-000000000005','鮮魚湯',90,'other',true,97),
('00000000-0000-4000-8000-000000001096','00000000-0000-4000-8000-000000000005','當歸羊肉湯',100,'other',true,98),
('00000000-0000-4000-8000-000000001097','00000000-0000-4000-8000-000000000005','當歸羊骨湯(限量)',90,'other',true,99),
('00000000-0000-4000-8000-000000001098','00000000-0000-4000-8000-000000000005','牛肉湯',120,'other',true,100),
('00000000-0000-4000-8000-000000001099','00000000-0000-4000-8000-000000000005','涮片羊肉爐',420,'other',true,101)
on conflict (id) do update set category_id = excluded.category_id, name = excluded.name,
  price = excluded.price, dish_type = excluded.dish_type, is_available = true, sort_order = excluded.sort_order;

-- 舊的範例菜色先下架（不刪除，後台可再上架）
update public.dishes set is_available = false
where id not in (select id from public.dishes where id::text like '00000000-0000-4000-8000-%');

-- 舊的合併品項下架（已拆分為什錦炒麵/什錦湯麵、沙茶牛肉米粉/沙茶羊肉米粉）
update public.dishes set is_available = false
where name in ('什錦炒/湯麵', '沙茶牛/羊肉米粉');

insert into public.option_groups (id, name, input_type, is_default, applies_to_dish_type, sort_order) values
('00000000-0000-4000-8000-000000002001','口味','multi',true,null,1),
('00000000-0000-4000-8000-000000002002','辣度','single',true,null,2),
('00000000-0000-4000-8000-000000002003','加飯','multi',true,'rice',3),
('00000000-0000-4000-8000-000000002004','加麵','multi',true,'noodle',4),
('00000000-0000-4000-8000-000000002005','加醬','multi',true,null,5),
('00000000-0000-4000-8000-000000002006','備註','text',true,null,6)
on conflict (id) do update set name = excluded.name, input_type = excluded.input_type,
  is_default = true, applies_to_dish_type = excluded.applies_to_dish_type, sort_order = excluded.sort_order;

insert into public.option_choices (id, group_id, label, extra_price, sort_order) values
('00000000-0000-4000-8000-000000003001','00000000-0000-4000-8000-000000002001','少油',0,1),
('00000000-0000-4000-8000-000000003002','00000000-0000-4000-8000-000000002001','少鹽',0,2),
('00000000-0000-4000-8000-000000003003','00000000-0000-4000-8000-000000002001','加重口味',0,3),
('00000000-0000-4000-8000-000000003004','00000000-0000-4000-8000-000000002002','不辣',0,1),
('00000000-0000-4000-8000-000000003005','00000000-0000-4000-8000-000000002002','小辣',0,2),
('00000000-0000-4000-8000-000000003006','00000000-0000-4000-8000-000000002002','中辣',0,3),
('00000000-0000-4000-8000-000000003007','00000000-0000-4000-8000-000000002002','大辣',0,4),
('00000000-0000-4000-8000-000000003008','00000000-0000-4000-8000-000000002003','加飯',10,1),
('00000000-0000-4000-8000-000000003009','00000000-0000-4000-8000-000000002004','加麵',10,1),
('00000000-0000-4000-8000-000000003010','00000000-0000-4000-8000-000000002005','加沙茶醬',5,1),
('00000000-0000-4000-8000-000000003011','00000000-0000-4000-8000-000000002005','加番茄醬',5,2)
on conflict (id) do update set group_id = excluded.group_id, label = excluded.label,
  extra_price = excluded.extra_price, sort_order = excluded.sort_order;
