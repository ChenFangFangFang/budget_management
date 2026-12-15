我们要对budget management进行改造，我们仍然使用nodeJS，supabase数据库，tailwind等，其他可以全部舍弃。
你先阅读prototype文件夹，那是改造后的样子。再阅读目前的项目。
1.0，已完成
在开始修改代码之前，我们先准备数据库，和迁移数据，目前已完成。
这一次，数据库需要新增一列，tag，枚举值有Daily Living, Travel, Big Purchase, Housing。其他保留。Scenario有新的枚举值，Supermarket,Dining Out, Takeaway， Transportation, Housing & Utilities, Shopping, Healthcare, Entertainment, Education, Accommodation, Other.
对于历史数据，我们需要做映射。所有数据tag归于Daily Living。Scenario映射如下，超市 - Supermarket， 交通 - Transportation， 外卖 -Takeaway，购物-Shopping，堂食 - Dining Out， 住房 - Housing & Utilities，其他都归为Other。 
我们先改造完数据库，再来修改代码。你负责改代码中数据库相关的部分，如果有必要，然后告诉我是否需要在supabase上做任何操作。
1.1，已完成
现在你需要阅读prototype文件夹和codebase，告诉我你的迭代计划，先不要修改代码。
1.2，已完成
1）ALTER TABLE expenses ADD COLUMN IF NOT EXISTS comment TEXT NOT NULL DEFAULT ''; 已执行
2）comment需要
3）图表使用原型图同款
4）PIN登陆后端设计保留，我稍后补充原型图后再做前端
5）头像，Wang-bubu，Chen-yier
6) 主题只做一个，Birch
7) 默认预算1000，注意所有金额都是欧元
可以开始修改代码了
1.3 本次任务
pin登陆页面保留，但是修改样式和app一致就可以