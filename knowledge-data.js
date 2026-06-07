// =====================================================================
//  Java 资深工程师知识网络 · 数据层
//  顶层 11 大类 / ~52 节点 · 每个节点下展开第 2 层概念池(骨架)
//  lv: have=已掌握(绿) / half=半懂(黄) / none=空白(红) —— 按用户画像校准
//  deps: 池内前置依赖(渲染成连线),体现"层层递进"
//  注:这是骨架(标签+一句话定位+连线)。深度教学内容在你说"带我学 X"时按需展开。
// =====================================================================
const DATA = [

// ───────────────────────── 1. Java 语言核心 ─────────────────────────
{id:"lang",title:"Java 语言核心",nodes:[
  {id:"collections",label:"集合框架",lv:"have",why:"你日常 CRUD 的骨架。但资深要能讲清扩容、红黑树、并发安全。",children:[
    {id:"col_list",label:"List(ArrayList/LinkedList)",lv:"have",why:"增删查复杂度差异决定选型。"},
    {id:"col_map",label:"Map(HashMap/TreeMap)",lv:"have",why:"最常用,但底层原理多数人说不清。"},
    {id:"col_set",label:"Set(HashSet/TreeSet)",lv:"have",why:"本质是 Map 的 key 包装。",deps:["col_map"]},
    {id:"col_hashmap",label:"HashMap 原理(扩容/红黑树)",lv:"half",why:"链表转红黑树、rehash、为什么容量是 2 的幂。",deps:["col_map"]},
    {id:"col_concurrent",label:"ConcurrentHashMap",lv:"none",why:"CAS+synchronized 分段,并发场景必考。",deps:["col_hashmap"]},
    {id:"col_iter",label:"Comparable/Comparator",lv:"half",why:"排序契约,自然序 vs 定制序。"},
    {id:"col_fail",label:"fail-fast / fail-safe",lv:"none",why:"遍历时改集合为何抛 ConcurrentModificationException。",deps:["col_list"]},
    {id:"col_tools",label:"Arrays/Collections 工具类",lv:"half",why:"asList 的坑、不可变集合。"},
  ]},
  {id:"generics",label:"泛型",lv:"half",why:"类型安全与 API 设计基础,读框架源码绕不开。",children:[
    {id:"gen_basic",label:"泛型类/方法/接口",lv:"half",why:"参数化类型的基本用法。"},
    {id:"gen_wildcard",label:"通配符 extends/super(PECS)",lv:"none",why:"生产者 extends、消费者 super,集合 API 的设计原则。",deps:["gen_basic"]},
    {id:"gen_erasure",label:"类型擦除",lv:"none",why:"运行期泛型消失、桥接方法,泛型一切坑的根源。",deps:["gen_basic"]},
    {id:"gen_bound",label:"有界类型参数",lv:"none",why:"约束类型上界。",deps:["gen_basic"]},
    {id:"gen_design",label:"泛型在 API 设计中的应用",lv:"none",why:"写出像 JDK 一样优雅的泛型接口。",deps:["gen_wildcard"]},
  ]},
  {id:"exception",label:"异常处理",lv:"have",why:"你会用。差距在取舍与最佳实践。",children:[
    {id:"ex_hierarchy",label:"异常体系(Throwable/Error/Exception)",lv:"have",why:"Error 不该 catch,Exception 才是业务范畴。"},
    {id:"ex_checked",label:"受检 vs 非受检",lv:"half",why:"何时用哪种,Spring 为何偏好运行时异常。",deps:["ex_hierarchy"]},
    {id:"ex_resource",label:"try-with-resources",lv:"half",why:"自动关闭资源,替代手动 finally close。"},
    {id:"ex_practice",label:"异常最佳实践",lv:"none",why:"不吞异常、不拿异常控流、保留异常链 cause。",deps:["ex_checked"]},
    {id:"ex_global",label:"自定义异常与全局处理",lv:"none",why:"@ControllerAdvice 统一兜底。",deps:["ex_practice"]},
  ]},
  {id:"io",label:"IO / NIO",lv:"half",why:"BIO 你写过;NIO/Netty 是高并发中间件的底座。",children:[
    {id:"io_bio",label:"BIO 流(字节/字符)",lv:"half",why:"InputStream/Reader 体系。"},
    {id:"io_buffer",label:"缓冲与装饰器模式",lv:"half",why:"BufferedXxx 就是装饰器模式的活样本。",deps:["io_bio"]},
    {id:"io_serial",label:"序列化(JSON/protobuf)",lv:"half",why:"传输与存储的格式选择。"},
    {id:"io_nio",label:"NIO(Buffer/Channel/Selector)",lv:"none",why:"多路复用,非阻塞高并发的起点。",deps:["io_bio"]},
    {id:"io_epoll",label:"多路复用与 epoll",lv:"none",why:"一个线程管上万连接的底层原理。",deps:["io_nio"]},
    {id:"io_netty",label:"Netty 框架",lv:"none",why:"RPC/网关/中间件客户端都用它。",deps:["io_nio"]},
  ]},
  {id:"modern",label:"现代 Java(record/虚拟线程)",lv:"none",why:"你停在 JDK8,大厂主流已是 17/21 LTS,差一个时代。",children:[
    {id:"mod_stream",label:"Stream / Lambda / 函数式",lv:"half",why:"JDK8 就有,你可能用过一点,但没吃透。"},
    {id:"mod_optional",label:"Optional",lv:"half",why:"优雅处理 null。"},
    {id:"mod_var",label:"var 局部变量推断",lv:"none",why:"JDK10,减少样板。"},
    {id:"mod_record",label:"record 不可变数据载体",lv:"none",why:"替代大量样板 POJO/DTO。"},
    {id:"mod_sealed",label:"sealed 密封类",lv:"none",why:"受控的继承,配合模式匹配。",deps:["mod_record"]},
    {id:"mod_pattern",label:"模式匹配(switch/instanceof)",lv:"none",why:"更安全的类型分支。",deps:["mod_sealed"]},
    {id:"mod_vthread",label:"虚拟线程(JDK21)",lv:"none",why:"颠覆线程池认知的高并发新范式。"},
  ]},
]},

// ───────────────────────── 2. JVM ─────────────────────────
{id:"jvm",title:"JVM",nodes:[
  {id:"memory",label:"内存结构",lv:"none",why:"堆/栈/方法区。线上 OOM 定位的前提。",children:[
    {id:"mem_heap",label:"堆(新生代/老年代)",lv:"none",why:"对象的家,GC 主战场。"},
    {id:"mem_stack",label:"虚拟机栈/栈帧",lv:"none",why:"局部变量表、操作数栈、StackOverflow。"},
    {id:"mem_metaspace",label:"方法区/元空间",lv:"none",why:"类信息存哪,JDK8 永久代去哪了。",deps:["mem_heap"]},
    {id:"mem_pc",label:"程序计数器",lv:"none",why:"唯一不会 OOM 的区域。"},
    {id:"mem_direct",label:"直接内存/堆外",lv:"none",why:"NIO 用它,绕过堆。",deps:["mem_heap"]},
    {id:"mem_obj",label:"对象内存布局",lv:"none",why:"对象头/Mark Word,跟锁升级直接相关。"},
    {id:"mem_oom",label:"OOM 的几种类型",lv:"none",why:"堆/栈/元空间各自怎么爆、怎么认。",deps:["mem_heap","mem_stack"]},
  ]},
  {id:"jmm",label:"JMM 内存模型",lv:"none",why:"happens-before 是并发一切正确性的根。",children:[
    {id:"jmm_3",label:"可见性/原子性/有序性",lv:"none",why:"并发三大问题的源头。"},
    {id:"jmm_hb",label:"happens-before 规则",lv:"none",why:"判断并发代码正确性的尺子。",deps:["jmm_3"]},
    {id:"jmm_reorder",label:"指令重排序",lv:"none",why:"为什么 DCL 单例需要 volatile。",deps:["jmm_3"]},
    {id:"jmm_volatile",label:"volatile 内存语义",lv:"none",why:"可见性+禁重排,但不保证原子性。",deps:["jmm_hb","jmm_reorder"]},
    {id:"jmm_final",label:"final 的内存语义",lv:"none",why:"安全发布的保证。",deps:["jmm_hb"]},
  ]},
  {id:"gc",label:"垃圾回收 GC",lv:"none",why:"G1/ZGC、GC 日志。线上 STW 排查硬技能。",children:[
    {id:"gc_root",label:"可达性分析 GC Roots",lv:"none",why:"凭什么判定一个对象是垃圾。"},
    {id:"gc_algo",label:"标记清除/复制/标记整理",lv:"none",why:"三种基础回收算法的取舍。",deps:["gc_root"]},
    {id:"gc_gen",label:"分代回收",lv:"none",why:"为什么分新生代/老年代。",deps:["gc_algo"]},
    {id:"gc_ref",label:"强软弱虚引用",lv:"none",why:"缓存设计与内存敏感场景。",deps:["gc_root"]},
    {id:"gc_collectors",label:"收集器(CMS/G1/ZGC)",lv:"none",why:"不同业务选不同收集器。",deps:["gc_gen"]},
    {id:"gc_log",label:"GC 日志分析",lv:"none",why:"线上调优的第一手证据。",deps:["gc_collectors"]},
  ]},
  {id:"classload",label:"类加载机制",lv:"none",why:"懂它才真懂 Spring 容器/SPI/热部署。",children:[
    {id:"cl_process",label:"加载→验证→准备→解析→初始化",lv:"none",why:"一个类怎么从字节码变成可用对象。"},
    {id:"cl_parent",label:"双亲委派模型",lv:"none",why:"为什么你写不了一个假的 java.lang.String。",deps:["cl_process"]},
    {id:"cl_loaders",label:"类加载器种类",lv:"none",why:"Bootstrap/Ext/App/自定义。",deps:["cl_parent"]},
    {id:"cl_break",label:"打破双亲委派(Tomcat/SPI)",lv:"none",why:"为什么 JDBC、Tomcat 要打破它。",deps:["cl_parent"]},
    {id:"cl_reflect",label:"反射",lv:"half",why:"你可能用过一点;所有框架的基石。"},
    {id:"cl_spi",label:"SPI 机制",lv:"none",why:"框架可插拔扩展的标准做法。",deps:["cl_break"]},
  ]},
  {id:"jvmtune",label:"JVM 调优",lv:"none",why:"串起以上做线上诊断,资深与中级的分界线。",children:[
    {id:"jt_params",label:"常用 JVM 参数",lv:"none",why:"堆大小、GC 选择、日志开关。"},
    {id:"jt_tools",label:"诊断工具(jstack/jmap/Arthas)",lv:"none",why:"线上不能 debug,全靠这些。",deps:["jt_params"]},
    {id:"jt_cpu",label:"CPU 飙高排查",lv:"none",why:"定位到具体线程和代码行。",deps:["jt_tools"]},
    {id:"jt_dump",label:"堆转储分析(MAT)",lv:"none",why:"找出谁占了内存。",deps:["jt_tools"]},
    {id:"jt_leak",label:"内存泄漏定位",lv:"none",why:"慢慢 OOM 的典型场景。",deps:["jt_dump"]},
  ]},
]},

// ───────────────────────── 3. 并发编程 ─────────────────────────
{id:"concurrency",title:"并发编程",nodes:[
  {id:"thread",label:"线程基础",lv:"half",why:"可能用过。资深要懂状态机与切换成本。",children:[
    {id:"th_create",label:"创建线程的方式",lv:"half",why:"Thread/Runnable/Callable 的区别。"},
    {id:"th_lifecycle",label:"线程状态机",lv:"none",why:"NEW→RUNNABLE→BLOCKED→WAITING→TERMINATED。",deps:["th_create"]},
    {id:"th_methods",label:"wait/notify/join/sleep",lv:"half",why:"线程协作,易混淆。",deps:["th_lifecycle"]},
    {id:"th_interrupt",label:"中断机制",lv:"none",why:"优雅停止线程的正确姿势。",deps:["th_lifecycle"]},
    {id:"th_local",label:"ThreadLocal",lv:"none",why:"线程隔离;弱引用内存泄漏坑。"},
    {id:"th_switch",label:"上下文切换成本",lv:"none",why:"线程不是越多越好。"},
  ]},
  {id:"volatile",label:"volatile / CAS",lv:"none",why:"可见性与无锁的基石,AQS/JUC 全建于其上。",children:[
    {id:"vo_visible",label:"保证可见性",lv:"none",why:"一个线程改了别的线程立刻看到。"},
    {id:"vo_order",label:"禁止重排序(内存屏障)",lv:"none",why:"底层用内存屏障实现。",deps:["vo_visible"]},
    {id:"vo_noatomic",label:"不保证原子性",lv:"none",why:"i++ 仍然线程不安全。",deps:["vo_visible"]},
    {id:"vo_cas",label:"CAS 原理",lv:"none",why:"比较并交换,乐观锁的硬件支持。"},
    {id:"vo_aba",label:"ABA 问题",lv:"none",why:"CAS 的经典陷阱与版本号解法。",deps:["vo_cas"]},
    {id:"vo_atomic",label:"Atomic 原子类",lv:"none",why:"无锁计数器。",deps:["vo_cas"]},
    {id:"vo_adder",label:"LongAdder / Unsafe",lv:"none",why:"高并发计数比 AtomicLong 更快。",deps:["vo_atomic"]},
  ]},
  {id:"lock",label:"锁机制",lv:"none",why:"synchronized 升级、ReentrantLock、死锁排查。",children:[
    {id:"lk_sync",label:"synchronized 用法",lv:"half",why:"你可能写过,但不懂它升级。"},
    {id:"lk_monitor",label:"monitor / 对象头",lv:"none",why:"synchronized 的底层实现。",deps:["lk_sync"]},
    {id:"lk_upgrade",label:"锁升级(偏向/轻量/重量)",lv:"none",why:"JDK6 后 synchronized 不再笨重。",deps:["lk_monitor"]},
    {id:"lk_reentrant",label:"ReentrantLock",lv:"none",why:"可中断、可超时、可公平的显式锁。",deps:["lk_sync"]},
    {id:"lk_rw",label:"读写锁",lv:"none",why:"读多写少场景提升并发。",deps:["lk_reentrant"]},
    {id:"lk_condition",label:"Condition 条件变量",lv:"none",why:"精准唤醒,替代 wait/notify。",deps:["lk_reentrant"]},
    {id:"lk_deadlock",label:"死锁(成因/排查/避免)",lv:"none",why:"线上事故高发,jstack 一眼看出。",deps:["lk_sync"]},
    {id:"lk_compare",label:"乐观锁 vs 悲观锁",lv:"none",why:"两种并发控制哲学。"},
  ]},
  {id:"juc",label:"JUC 并发工具",lv:"none",why:"并发容器、协作工具、异步编排。",children:[
    {id:"juc_chm",label:"ConcurrentHashMap",lv:"none",why:"最重要的并发容器。"},
    {id:"juc_cow",label:"CopyOnWriteArrayList",lv:"none",why:"读多写少的并发列表。"},
    {id:"juc_queue",label:"阻塞队列家族",lv:"none",why:"生产者消费者的标准载体。"},
    {id:"juc_latch",label:"CountDownLatch",lv:"none",why:"等多个任务都完成。"},
    {id:"juc_barrier",label:"CyclicBarrier",lv:"none",why:"一组线程互相等待。",deps:["juc_latch"]},
    {id:"juc_semaphore",label:"Semaphore",lv:"none",why:"控制并发资源数,限流雏形。"},
    {id:"juc_future",label:"Future / CompletableFuture",lv:"none",why:"异步编排,实战高频。"},
  ]},
  {id:"aqs",label:"AQS",lv:"none",why:"半个 JUC 源码都是它,锁/信号量/线程池的母体。",children:[
    {id:"aqs_state",label:"state 状态变量",lv:"none",why:"用一个 int 表达锁的占用。"},
    {id:"aqs_queue",label:"CLH 队列",lv:"none",why:"抢不到锁的线程在这里排队。",deps:["aqs_state"]},
    {id:"aqs_exclusive",label:"独占模式",lv:"none",why:"ReentrantLock 的底层。",deps:["aqs_queue"]},
    {id:"aqs_share",label:"共享模式",lv:"none",why:"Semaphore/CountDownLatch 的底层。",deps:["aqs_queue"]},
    {id:"aqs_template",label:"模板方法设计",lv:"none",why:"AQS 怎么把通用逻辑和定制点分开。",deps:["aqs_state"]},
  ]},
  {id:"threadpool",label:"线程池",lv:"half",why:"你 newFixedThreadPool 过,但里面是一整章。",children:[
    {id:"tp_params",label:"七大核心参数",lv:"none",why:"每个调错都是线上事故。"},
    {id:"tp_flow",label:"任务提交流程",lv:"none",why:"核心线程→队列→最大线程→拒绝,顺序是考点。",deps:["tp_params"]},
    {id:"tp_reject",label:"四种拒绝策略",lv:"none",why:"默默丢任务还是拖垮调用方。",deps:["tp_flow"]},
    {id:"tp_queue",label:"阻塞队列选择",lv:"half",why:"用哪种队列直接决定行为。这里还能再钻第3层。",deps:["tp_params"],children:[
      {id:"q_array",label:"ArrayBlockingQueue",lv:"half",why:"有界数组队列。"},
      {id:"q_linked",label:"LinkedBlockingQueue",lv:"half",why:"默认近乎无界 —— Executors OOM 元凶。"},
      {id:"q_sync",label:"SynchronousQueue",lv:"none",why:"不存元素直接交手,CachedThreadPool 用它。"},
      {id:"q_priority",label:"PriorityBlockingQueue",lv:"none",why:"带优先级的无界队列。"},
      {id:"q_delay",label:"DelayQueue",lv:"none",why:"延迟队列,定时任务底层。",deps:["q_priority"]},
    ]},
    {id:"tp_worker",label:"Worker 工作线程",lv:"none",why:"内部类自己继承了 AQS —— 跟并发主图的连线。",deps:["tp_queue"]},
    {id:"tp_state",label:"线程池状态流转",lv:"none",why:"一个 ctl 高低位同时存状态和线程数。",deps:["tp_worker"]},
    {id:"tp_builtin",label:"内置池 & 为何禁用 Executors",lv:"half",why:"你大概率正用着被禁的那几个。",deps:["tp_params","tp_queue"]},
    {id:"tp_tune",label:"参数怎么调(CPU vs IO 密集)",lv:"none",why:"给出数字而非拍脑袋。",deps:["tp_flow"]},
    {id:"tp_monitor",label:"监控与动态线程池",lv:"none",why:"运行时调参,从会用到会运营。",deps:["tp_state"]},
    {id:"tp_async",label:"Spring @Async / TaskExecutor",lv:"none",why:"框架里你天天间接用它。",deps:["tp_builtin"]},
  ]},
]},

// ───────────────────────── 4. Spring 生态 ─────────────────────────
{id:"spring",title:"Spring 生态",nodes:[
  {id:"ioc",label:"IoC / DI 容器",lv:"none",why:"Spring 的心脏,你最大的目标。",children:[
    {id:"ioc_bean",label:"Bean 概念与配置方式",lv:"none",why:"XML/注解/JavaConfig 三种声明。"},
    {id:"ioc_di",label:"依赖注入(构造/setter/字段)",lv:"none",why:"为什么推荐构造器注入。",deps:["ioc_bean"]},
    {id:"ioc_anno",label:"常用注解",lv:"none",why:"@Component/@Autowired/@Qualifier。",deps:["ioc_di"]},
    {id:"ioc_scope",label:"Bean 作用域",lv:"none",why:"单例/原型,单例的线程安全问题。",deps:["ioc_bean"]},
    {id:"ioc_lifecycle",label:"Bean 生命周期",lv:"none",why:"实例化→属性填充→初始化→销毁。",deps:["ioc_bean"]},
    {id:"ioc_circular",label:"循环依赖与三级缓存",lv:"none",why:"Spring 面试天王山。",deps:["ioc_lifecycle"]},
    {id:"ioc_bpp",label:"BeanPostProcessor 扩展点",lv:"none",why:"AOP/事务都靠它织入。",deps:["ioc_lifecycle"]},
  ]},
  {id:"aop",label:"AOP",lv:"none",why:"事务/日志/权限的统一实现,底层是动态代理。",children:[
    {id:"aop_concept",label:"切面/切点/通知/连接点",lv:"none",why:"AOP 的基本术语。"},
    {id:"aop_proxy",label:"JDK 代理 vs CGLIB",lv:"none",why:"有接口用 JDK,没接口用 CGLIB。",deps:["aop_concept"]},
    {id:"aop_advice",label:"五种通知类型",lv:"none",why:"前置/后置/环绕/异常/最终。",deps:["aop_concept"]},
    {id:"aop_pointcut",label:"切点表达式",lv:"none",why:"精准匹配要增强的方法。",deps:["aop_concept"]},
    {id:"aop_apps",label:"应用(事务/日志/限流)",lv:"none",why:"AOP 落地的真实场景。",deps:["aop_proxy"]},
  ]},
  {id:"mvc",label:"Spring MVC",lv:"none",why:"直接替代你手写的 Servlet/Tomcat。",children:[
    {id:"mvc_flow",label:"请求流程(DispatcherServlet)",lv:"none",why:"一个请求进来怎么走完全程。"},
    {id:"mvc_handler",label:"控制器与映射",lv:"none",why:"@RequestMapping 怎么分发。",deps:["mvc_flow"]},
    {id:"mvc_param",label:"参数绑定与校验",lv:"none",why:"@Valid 优雅校验。",deps:["mvc_handler"]},
    {id:"mvc_resp",label:"返回值与 JSON",lv:"none",why:"@ResponseBody 与统一返回体。",deps:["mvc_handler"]},
    {id:"mvc_interceptor",label:"拦截器 vs 过滤器",lv:"none",why:"两者时机与能力的差别。",deps:["mvc_flow"]},
  ]},
  {id:"boot",label:"Spring Boot",lv:"none",why:"自动装配,你的核心短期目标。",children:[
    {id:"boot_auto",label:"自动装配原理",lv:"none",why:"@SpringBootApplication 背后做了什么。"},
    {id:"boot_starter",label:"starter 起步依赖",lv:"none",why:"一个依赖装一整套。",deps:["boot_auto"]},
    {id:"boot_condition",label:"条件装配 @Conditional",lv:"none",why:"按条件决定装不装。",deps:["boot_auto"]},
    {id:"boot_config",label:"配置文件与多环境",lv:"none",why:"application.yml、profile 切换。"},
    {id:"boot_embed",label:"内嵌 Tomcat",lv:"none",why:"替代你现在外置 Tomcat 的部署。"},
    {id:"boot_actuator",label:"监控 Actuator",lv:"none",why:"健康检查与指标暴露。"},
  ]},
  {id:"tx",label:"声明式事务",lv:"none",why:"@Transactional = AOP + 数据库事务。",children:[
    {id:"tx_decl",label:"@Transactional 用法",lv:"none",why:"一行注解开启事务。"},
    {id:"tx_propagation",label:"传播行为",lv:"none",why:"REQUIRED/REQUIRES_NEW 等七种。",deps:["tx_decl"]},
    {id:"tx_isolation",label:"隔离级别",lv:"none",why:"对应数据库的隔离级别。",deps:["tx_decl"]},
    {id:"tx_invalid",label:"事务失效场景",lv:"none",why:"自调用/异常类型/非 public,经典坑。",deps:["tx_decl"]},
    {id:"tx_principle",label:"实现原理",lv:"none",why:"AOP 代理 + ThreadLocal 绑定连接。",deps:["tx_decl"]},
  ]},
  {id:"cloud",label:"Spring Cloud",lv:"none",why:"微服务全家桶,建于 Boot + 分布式之上。",children:[
    {id:"sc_register",label:"服务注册发现",lv:"none",why:"服务怎么找到彼此。"},
    {id:"sc_config",label:"配置中心",lv:"none",why:"集中管理配置。"},
    {id:"sc_feign",label:"远程调用 OpenFeign",lv:"none",why:"像调本地方法一样调远程。",deps:["sc_register"]},
    {id:"sc_lb",label:"负载均衡",lv:"none",why:"请求怎么分到多个实例。",deps:["sc_register"]},
    {id:"sc_gateway",label:"网关",lv:"none",why:"统一入口、鉴权、路由。"},
    {id:"sc_circuit",label:"熔断降级",lv:"none",why:"防止雪崩。"},
  ]},
]},

// ───────────────────────── 5. 数据库与持久层 ─────────────────────────
{id:"db",title:"数据库与持久层",nodes:[
  {id:"jdbc",label:"JDBC",lv:"have",why:"你的现状基线。",children:[
    {id:"jd_flow",label:"连接→执行→结果集",lv:"have",why:"JDBC 五步走。"},
    {id:"jd_prepared",label:"PreparedStatement 防注入",lv:"half",why:"为什么不能拼 SQL。",deps:["jd_flow"]},
    {id:"jd_tx",label:"事务控制",lv:"half",why:"手动 commit/rollback。",deps:["jd_flow"]},
    {id:"jd_batch",label:"批处理",lv:"none",why:"批量插入的性能关键。",deps:["jd_flow"]},
    {id:"jd_pool",label:"为什么需要连接池",lv:"half",why:"建连接很贵,所以要复用。",deps:["jd_flow"]},
  ]},
  {id:"mybatis",label:"MyBatis",lv:"none",why:"国内最主流持久层,几乎一定替代你手写 JDBC。",children:[
    {id:"mb_mapper",label:"Mapper 与 SQL 映射",lv:"none",why:"接口+XML 的核心模式。"},
    {id:"mb_dynamic",label:"动态 SQL",lv:"none",why:"if/foreach 拼条件。",deps:["mb_mapper"]},
    {id:"mb_result",label:"结果映射 resultMap",lv:"none",why:"复杂对象、关联查询。",deps:["mb_mapper"]},
    {id:"mb_cache",label:"一级/二级缓存",lv:"none",why:"缓存机制与坑。",deps:["mb_mapper"]},
    {id:"mb_principle",label:"执行原理(动态代理)",lv:"none",why:"接口没实现类却能调,靠代理。",deps:["mb_mapper"]},
    {id:"mb_plus",label:"MyBatis-Plus",lv:"none",why:"少写 CRUD 样板。",deps:["mb_mapper"]},
  ]},
  {id:"pool",label:"连接池",lv:"half",why:"本质是资源池,与线程池同源思想。",children:[
    {id:"po_why",label:"池化思想",lv:"half",why:"复用昂贵资源。"},
    {id:"po_params",label:"核心参数",lv:"none",why:"最大/最小连接、超时。",deps:["po_why"]},
    {id:"po_hikari",label:"HikariCP",lv:"none",why:"Spring Boot 默认,以快著称。",deps:["po_params"]},
    {id:"po_druid",label:"Druid 与监控",lv:"none",why:"阿里出品,带监控面板。",deps:["po_params"]},
    {id:"po_leak",label:"连接泄漏排查",lv:"none",why:"忘了关连接的典型事故。",deps:["po_params"]},
  ]},
  {id:"index",label:"索引原理",lv:"none",why:"B+ 树。99% 慢查询根因。",children:[
    {id:"idx_bplus",label:"B+ 树结构",lv:"none",why:"为什么用 B+ 树而不是哈希/二叉树。"},
    {id:"idx_type",label:"聚簇 vs 非聚簇",lv:"none",why:"主键索引和普通索引的本质差别。",deps:["idx_bplus"]},
    {id:"idx_cover",label:"覆盖索引/回表",lv:"none",why:"少一次回表就快一截。",deps:["idx_type"]},
    {id:"idx_compose",label:"联合索引与最左前缀",lv:"none",why:"索引顺序决定能不能用上。",deps:["idx_type"]},
    {id:"idx_fail",label:"索引失效场景",lv:"none",why:"函数/隐式转换/like 让索引白建。",deps:["idx_compose"]},
    {id:"idx_explain",label:"explain 执行计划",lv:"none",why:"看 SQL 到底走没走索引。",deps:["idx_fail"]},
  ]},
  {id:"dbtx",label:"事务与隔离级别",lv:"half",why:"你 commit 过,但 MVCC/幻读是资深必懂。",children:[
    {id:"dt_acid",label:"ACID",lv:"half",why:"事务四大特性。"},
    {id:"dt_isolation",label:"四种隔离级别",lv:"half",why:"读未提交到串行化。",deps:["dt_acid"]},
    {id:"dt_problems",label:"脏读/不可重复读/幻读",lv:"none",why:"隔离级别要解决的三个问题。",deps:["dt_isolation"]},
    {id:"dt_mvcc",label:"MVCC 多版本并发",lv:"none",why:"读不加锁的核心机制。",deps:["dt_isolation"]},
    {id:"dt_lock",label:"行锁/间隙锁/表锁",lv:"none",why:"幻读怎么被间隙锁挡住。",deps:["dt_mvcc"]},
    {id:"dt_log",label:"undo/redo log",lv:"none",why:"回滚与崩溃恢复的底层。",deps:["dt_mvcc"]},
  ]},
  {id:"sqlopt",label:"SQL 优化",lv:"none",why:"串起索引+隔离,线上性能第一战场。",children:[
    {id:"so_slow",label:"慢查询定位",lv:"none",why:"慢查询日志开起来。"},
    {id:"so_index",label:"索引优化",lv:"none",why:"最直接的提速手段。",deps:["so_slow"]},
    {id:"so_rewrite",label:"SQL 改写",lv:"none",why:"子查询改 join、避免 select *。",deps:["so_slow"]},
    {id:"so_page",label:"深分页优化",lv:"none",why:"limit 100000,10 为什么慢。",deps:["so_index"]},
    {id:"so_split",label:"分库分表",lv:"none",why:"单表千万级后的终极手段。",deps:["so_index"]},
  ]},
]},

// ───────────────────────── 6. 中间件 ─────────────────────────
{id:"middleware",title:"中间件",nodes:[
  {id:"redis",label:"Redis",lv:"none",why:"最常用中间件。缓存/分布式锁/限流的载体。",children:[
    {id:"rd_types",label:"五种基本数据类型",lv:"none",why:"String/Hash/List/Set/ZSet 各自场景。"},
    {id:"rd_struct",label:"底层数据结构",lv:"none",why:"跳表、压缩列表等。",deps:["rd_types"]},
    {id:"rd_single",label:"单线程模型",lv:"none",why:"为什么单线程还这么快。"},
    {id:"rd_persist",label:"持久化 RDB/AOF",lv:"none",why:"宕机数据怎么不丢。"},
    {id:"rd_expire",label:"过期与内存淘汰",lv:"none",why:"内存满了删谁。",deps:["rd_types"]},
    {id:"rd_cluster",label:"主从/哨兵/集群",lv:"none",why:"高可用与扩展。",deps:["rd_persist"]},
    {id:"rd_scene",label:"典型应用场景",lv:"none",why:"缓存/计数/排行榜/分布式锁。",deps:["rd_types"]},
  ]},
  {id:"mq",label:"消息队列 Kafka/RabbitMQ",lv:"none",why:"解耦/削峰/异步,分布式系统的血管。",children:[
    {id:"mq_model",label:"消息模型",lv:"none",why:"点对点 vs 发布订阅。"},
    {id:"mq_role",label:"削峰/解耦/异步",lv:"none",why:"MQ 到底解决什么问题。"},
    {id:"mq_reliable",label:"可靠投递(不丢消息)",lv:"none",why:"生产/存储/消费三段都要保证。",deps:["mq_model"]},
    {id:"mq_idempotent",label:"重复消费与幂等",lv:"none",why:"至少一次投递必然重复。",deps:["mq_reliable"]},
    {id:"mq_order",label:"顺序消息",lv:"none",why:"怎么保证消费有序。",deps:["mq_model"]},
    {id:"mq_backlog",label:"消息积压",lv:"none",why:"消费跟不上怎么办。",deps:["mq_reliable"]},
    {id:"mq_select",label:"Kafka/RabbitMQ/RocketMQ 选型",lv:"none",why:"不同场景选不同 MQ。",deps:["mq_model"]},
  ]},
  {id:"es",label:"Elasticsearch",lv:"none",why:"全文检索与日志分析标配。",children:[
    {id:"es_invert",label:"倒排索引",lv:"none",why:"为什么搜得快的核心。"},
    {id:"es_doc",label:"文档/索引/分片",lv:"none",why:"ES 的数据组织方式。",deps:["es_invert"]},
    {id:"es_query",label:"DSL 查询",lv:"none",why:"复杂检索条件。",deps:["es_doc"]},
    {id:"es_analyze",label:"分词器",lv:"none",why:"中文检索的关键。",deps:["es_query"]},
    {id:"es_scene",label:"应用场景(检索/ELK)",lv:"none",why:"搜索框与日志平台。",deps:["es_query"]},
  ]},
  {id:"nacos",label:"Nacos 注册/配置中心",lv:"none",why:"微服务的通讯录与配置仓库。",children:[
    {id:"na_register",label:"服务注册发现",lv:"none",why:"服务上下线自动感知。"},
    {id:"na_config",label:"动态配置",lv:"none",why:"改配置不重启。"},
    {id:"na_health",label:"健康检查",lv:"none",why:"剔除挂掉的实例。",deps:["na_register"]},
    {id:"na_cap",label:"CP/AP 切换",lv:"none",why:"一致性与可用性的取舍。",deps:["na_register"]},
  ]},
  {id:"sentinel",label:"Sentinel 流控",lv:"none",why:"限流熔断降级,保护系统不被打垮。",children:[
    {id:"se_algo",label:"限流算法",lv:"none",why:"计数/漏桶/令牌桶/滑动窗口。"},
    {id:"se_flow",label:"流量控制",lv:"none",why:"QPS 超了就拦。",deps:["se_algo"]},
    {id:"se_degrade",label:"熔断降级",lv:"none",why:"依赖挂了快速失败。",deps:["se_flow"]},
    {id:"se_hot",label:"热点参数限流",lv:"none",why:"针对某个参数值限流。",deps:["se_flow"]},
  ]},
]},

// ───────────────────────── 7. 数据结构与算法 ─────────────────────────
{id:"algo",title:"数据结构与算法",nodes:[
  {id:"bigo",label:"复杂度分析",lv:"none",why:"评估代码好坏的尺子,资深的本能。",children:[
    {id:"bo_time",label:"时间复杂度",lv:"none",why:"O(n)、O(logn) 的含义。"},
    {id:"bo_space",label:"空间复杂度",lv:"none",why:"时间换空间的取舍。",deps:["bo_time"]},
    {id:"bo_analyze",label:"复杂度推导",lv:"none",why:"循环嵌套怎么算。",deps:["bo_time"]},
    {id:"bo_amortized",label:"均摊分析",lv:"none",why:"ArrayList 扩容为什么还算 O(1)。",deps:["bo_analyze"]},
  ]},
  {id:"ds",label:"基础数据结构",lv:"half",why:"就是集合框架的背后原理,你已会一半。",children:[
    {id:"d_array",label:"数组",lv:"have",why:"随机访问 O(1)。"},
    {id:"d_list",label:"链表",lv:"half",why:"增删 O(1) 查 O(n)。"},
    {id:"d_stackqueue",label:"栈与队列",lv:"half",why:"FILO 与 FIFO。"},
    {id:"d_hash",label:"哈希表",lv:"half",why:"HashMap 的理论原型。",deps:["d_array"]},
    {id:"d_tree",label:"树(BST/平衡/红黑)",lv:"none",why:"TreeMap、数据库索引的基础。",deps:["d_list"]},
    {id:"d_heap",label:"堆",lv:"none",why:"优先队列、Top K。",deps:["d_tree"]},
    {id:"d_graph",label:"图",lv:"none",why:"最短路、依赖关系。",deps:["d_tree"]},
  ]},
  {id:"leetcode",label:"常见算法题型",lv:"none",why:"大厂面试硬门槛。",children:[
    {id:"lc_two",label:"双指针/滑动窗口",lv:"none",why:"数组字符串高频套路。"},
    {id:"lc_binary",label:"二分查找",lv:"none",why:"有序数据的标配。"},
    {id:"lc_dfsbfs",label:"DFS / BFS",lv:"none",why:"树和图的遍历基础。"},
    {id:"lc_dp",label:"动态规划",lv:"none",why:"最难也最高频。",deps:["lc_dfsbfs"]},
    {id:"lc_backtrack",label:"回溯",lv:"none",why:"排列组合类。",deps:["lc_dfsbfs"]},
    {id:"lc_sort",label:"排序算法",lv:"none",why:"快排/归并/堆排原理。"},
  ]},
]},

// ───────────────────────── 8. 设计模式与架构 ─────────────────────────
{id:"design",title:"设计模式与架构",nodes:[
  {id:"gof",label:"GoF 设计模式",lv:"none",why:"Spring 源码遍地都是,学框架前先认它们。",children:[
    {id:"gof_solid",label:"六大设计原则(SOLID)",lv:"none",why:"所有模式背后的指导思想。"},
    {id:"gof_create",label:"创建型(单例/工厂/建造者)",lv:"none",why:"怎么优雅地造对象。",deps:["gof_solid"]},
    {id:"gof_struct",label:"结构型(代理/适配/装饰)",lv:"none",why:"怎么组合对象。",deps:["gof_solid"]},
    {id:"gof_behavior",label:"行为型(策略/模板/观察者)",lv:"none",why:"怎么分配职责。",deps:["gof_solid"]},
    {id:"gof_singleton",label:"单例的多种写法",lv:"none",why:"DCL 为什么要 volatile —— 连回 JMM。",deps:["gof_create"]},
    {id:"gof_spring",label:"框架中的设计模式",lv:"none",why:"在 Spring 里认出它们。",deps:["gof_struct","gof_behavior"]},
  ]},
  {id:"ddd",label:"DDD 领域驱动",lv:"none",why:"对抗屎山的方法论。",children:[
    {id:"ddd_concept",label:"领域/限界上下文",lv:"none",why:"先划清边界。"},
    {id:"ddd_entity",label:"实体/值对象/聚合根",lv:"none",why:"领域模型的积木。",deps:["ddd_concept"]},
    {id:"ddd_layer",label:"分层架构",lv:"none",why:"应用/领域/基础设施分层。",deps:["ddd_concept"]},
    {id:"ddd_anti",label:"贫血 vs 充血模型",lv:"none",why:"你现在多半是贫血模型。",deps:["ddd_entity"]},
  ]},
  {id:"micro",label:"微服务架构",lv:"none",why:"系统怎么拆,资深要能做决策。",children:[
    {id:"mi_split",label:"服务拆分原则",lv:"none",why:"按什么边界拆。"},
    {id:"mi_comm",label:"服务间通信",lv:"none",why:"同步 RPC vs 异步消息。",deps:["mi_split"]},
    {id:"mi_data",label:"数据一致性",lv:"none",why:"拆了库怎么保证一致。",deps:["mi_split"]},
    {id:"mi_vs",label:"微服务 vs 单体取舍",lv:"none",why:"不是越微越好。"},
  ]},
]},

// ───────────────────────── 9. 分布式与系统设计 ─────────────────────────
{id:"distributed",title:"分布式与系统设计",nodes:[
  {id:"cap",label:"CAP 与一致性",lv:"none",why:"分布式世界的物理定律,一切取舍的起点。",children:[
    {id:"cap_theory",label:"CAP 定理",lv:"none",why:"一致性、可用性、分区容错只能取二。"},
    {id:"cap_base",label:"BASE 理论",lv:"none",why:"对 CAP 的工程化妥协。",deps:["cap_theory"]},
    {id:"cap_level",label:"强/弱/最终一致性",lv:"none",why:"一致性的不同强度。",deps:["cap_theory"]},
    {id:"cap_consensus",label:"共识算法(Paxos/Raft)",lv:"none",why:"分布式怎么达成一致。",deps:["cap_level"]},
  ]},
  {id:"cache",label:"缓存设计",lv:"none",why:"一上 Redis 就遇到的真实战场。",children:[
    {id:"ca_penetration",label:"缓存穿透",lv:"none",why:"查不存在的 key 打穿到 DB。"},
    {id:"ca_breakdown",label:"缓存击穿",lv:"none",why:"热点 key 过期瞬间被打爆。"},
    {id:"ca_avalanche",label:"缓存雪崩",lv:"none",why:"大量 key 同时过期。",deps:["ca_breakdown"]},
    {id:"ca_consistency",label:"缓存与 DB 一致性",lv:"none",why:"更新策略与延迟双删。"},
    {id:"ca_pattern",label:"读写模式(Cache Aside)",lv:"none",why:"主流缓存读写套路。",deps:["ca_consistency"]},
  ]},
  {id:"dlock",label:"分布式锁",lv:"none",why:"多实例下保证只有一个干活。",children:[
    {id:"dl_why",label:"为什么需要分布式锁",lv:"none",why:"单机锁在多实例下失效。"},
    {id:"dl_redis",label:"Redis 实现(SETNX/Redlock)",lv:"none",why:"最常见的实现。",deps:["dl_why"]},
    {id:"dl_zk",label:"Zookeeper 实现",lv:"none",why:"基于临时顺序节点。",deps:["dl_why"]},
    {id:"dl_redisson",label:"Redisson 看门狗",lv:"none",why:"自动续期,生产首选。",deps:["dl_redis"]},
  ]},
  {id:"dtx",label:"分布式事务",lv:"none",why:"跨库跨服务的一致性。",children:[
    {id:"dx_why",label:"为什么难",lv:"none",why:"没有全局事务管理器。"},
    {id:"dx_2pc",label:"2PC / 3PC",lv:"none",why:"两阶段提交的思想与缺陷。",deps:["dx_why"]},
    {id:"dx_tcc",label:"TCC",lv:"none",why:"try-confirm-cancel 补偿。",deps:["dx_why"]},
    {id:"dx_msg",label:"本地消息表/事务消息",lv:"none",why:"最终一致的落地方案。",deps:["dx_why"]},
    {id:"dx_seata",label:"Seata",lv:"none",why:"主流分布式事务框架。",deps:["dx_2pc"]},
  ]},
  {id:"ratelimit",label:"限流熔断",lv:"none",why:"高可用的护栏。",children:[
    {id:"rl_algo",label:"限流算法",lv:"none",why:"令牌桶/漏桶/滑动窗口。"},
    {id:"rl_single",label:"单机限流",lv:"none",why:"Guava RateLimiter。",deps:["rl_algo"]},
    {id:"rl_dist",label:"分布式限流(Redis+Lua)",lv:"none",why:"全局维度限流。",deps:["rl_single"]},
    {id:"rl_circuit",label:"熔断器模式",lv:"none",why:"快速失败,防止级联崩溃。"},
  ]},
]},

// ───────────────────────── 10. 工程实践 ─────────────────────────
{id:"eng",title:"工程实践",nodes:[
  {id:"maven",label:"Maven 构建",lv:"have",why:"你的强项。往上是冲突解决与多模块设计。",children:[
    {id:"mv_coord",label:"坐标与仓库",lv:"have",why:"GAV 定位依赖。"},
    {id:"mv_lifecycle",label:"生命周期与阶段",lv:"half",why:"clean/compile/package/install。",deps:["mv_coord"]},
    {id:"mv_depend",label:"依赖传递与冲突",lv:"half",why:"为什么会引入意外版本。",deps:["mv_coord"]},
    {id:"mv_scope",label:"依赖范围 scope",lv:"half",why:"compile/provided/test。",deps:["mv_depend"]},
    {id:"mv_multi",label:"多模块管理",lv:"have",why:"你已在做的事。",deps:["mv_coord"]},
    {id:"mv_plugin",label:"常用插件",lv:"half",why:"打包、编译版本控制。",deps:["mv_lifecycle"]},
  ]},
  {id:"git",label:"Git 进阶",lv:"half",why:"会基本操作,协作流是资深日常。",children:[
    {id:"g_basic",label:"基本操作",lv:"have",why:"add/commit/push/pull。"},
    {id:"g_branch",label:"分支模型",lv:"half",why:"分支怎么开怎么合。",deps:["g_basic"]},
    {id:"g_merge",label:"merge vs rebase",lv:"none",why:"两种合并的取舍与冲突处理。",deps:["g_branch"]},
    {id:"g_cherry",label:"cherry-pick / stash",lv:"none",why:"挑拣提交、临时存档。",deps:["g_branch"]},
    {id:"g_reset",label:"reset / revert / reflog",lv:"none",why:"撤销与后悔药。",deps:["g_basic"]},
    {id:"g_flow",label:"团队协作流",lv:"none",why:"Git Flow / trunk-based。",deps:["g_branch"]},
  ]},
  {id:"test",label:"单元测试",lv:"half",why:"重构屎山的安全网。",children:[
    {id:"t_junit",label:"JUnit",lv:"half",why:"测试框架基础。"},
    {id:"t_assert",label:"断言",lv:"half",why:"验证预期结果。",deps:["t_junit"]},
    {id:"t_mock",label:"Mockito 打桩",lv:"none",why:"隔离依赖测单元。",deps:["t_junit"]},
    {id:"t_coverage",label:"覆盖率",lv:"none",why:"测到了多少代码。",deps:["t_junit"]},
    {id:"t_tdd",label:"TDD",lv:"none",why:"先写测试再写实现。",deps:["t_assert"]},
  ]},
  {id:"cicd",label:"CI/CD",lv:"none",why:"从手动部署 Tomcat 到自动化流水线。",children:[
    {id:"ci_concept",label:"CI/CD 概念",lv:"none",why:"持续集成与持续交付。"},
    {id:"ci_jenkins",label:"Jenkins 流水线",lv:"none",why:"最常见的 CI 工具。",deps:["ci_concept"]},
    {id:"ci_gitlab",label:"GitLab CI",lv:"none",why:"代码仓自带流水线。",deps:["ci_concept"]},
    {id:"ci_pipeline",label:"流水线编排",lv:"none",why:"构建-测试-部署串起来。",deps:["ci_jenkins"]},
  ]},
  {id:"k8s",label:"Docker / K8s",lv:"none",why:"云原生基建,你画像写了零经验。",children:[
    {id:"k_docker",label:"Docker 镜像/容器",lv:"none",why:"打包一次到处跑。"},
    {id:"k_dockerfile",label:"Dockerfile",lv:"none",why:"怎么构建镜像。",deps:["k_docker"]},
    {id:"k_compose",label:"docker-compose",lv:"none",why:"本地多容器编排。",deps:["k_dockerfile"]},
    {id:"k_pod",label:"K8s Pod/Deployment/Service",lv:"none",why:"K8s 三大核心对象。",deps:["k_docker"]},
    {id:"k_config",label:"ConfigMap/Secret",lv:"none",why:"配置与密钥管理。",deps:["k_pod"]},
    {id:"k_scale",label:"弹性伸缩",lv:"none",why:"按负载自动扩缩容。",deps:["k_pod"]},
  ]},
]},

// ───────────────────────── 11. AI 应用开发 ─────────────────────────
{id:"ai",title:"AI 应用开发(中期目标)",nodes:[
  {id:"llm",label:"LLM 集成",lv:"none",why:"调大模型 API,Java 侧用 Spring AI / LangChain4j。",children:[
    {id:"ai_api",label:"调用大模型 API",lv:"none",why:"最基础的一步。"},
    {id:"ai_prompt",label:"提示工程",lv:"none",why:"怎么问决定了答得好不好。",deps:["ai_api"]},
    {id:"ai_token",label:"token / 上下文窗口",lv:"none",why:"成本与长度限制。",deps:["ai_api"]},
    {id:"ai_spring",label:"Spring AI / LangChain4j",lv:"none",why:"Java 生态的集成框架。",deps:["ai_api"]},
    {id:"ai_stream",label:"流式输出",lv:"none",why:"打字机效果与 SSE。",deps:["ai_api"]},
  ]},
  {id:"rag",label:"RAG 检索增强",lv:"none",why:"让大模型用上你的私有知识。",children:[
    {id:"rag_embed",label:"向量化 embedding",lv:"none",why:"把文本变成向量。"},
    {id:"rag_chunk",label:"文档切分",lv:"none",why:"切得好坏直接影响效果。",deps:["rag_embed"]},
    {id:"rag_vector",label:"向量数据库",lv:"none",why:"存储与相似检索。",deps:["rag_embed"]},
    {id:"rag_retrieve",label:"检索与重排",lv:"none",why:"找出最相关的片段。",deps:["rag_vector"]},
    {id:"rag_pipe",label:"RAG 完整流程",lv:"none",why:"检索+拼 prompt+生成。",deps:["rag_retrieve"]},
  ]},
  {id:"agent",label:"Agent 智能体",lv:"none",why:"让大模型自己调工具、做决策。",children:[
    {id:"ag_concept",label:"Agent 概念",lv:"none",why:"感知-决策-行动循环。"},
    {id:"ag_tool",label:"Function Calling 工具调用",lv:"none",why:"让模型调你的函数。",deps:["ag_concept"]},
    {id:"ag_react",label:"ReAct 推理-行动",lv:"none",why:"边想边做的范式。",deps:["ag_tool"]},
    {id:"ag_memory",label:"记忆与多轮",lv:"none",why:"让 Agent 记住上下文。",deps:["ag_concept"]},
    {id:"ag_multi",label:"多 Agent 协作",lv:"none",why:"多个智能体分工。",deps:["ag_react"]},
  ]},
]},

];
