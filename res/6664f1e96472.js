/**
 * 影视TV 弹幕支持 
    * https://t.me/fongmi_offical/
    * https://github.com/FongMi/Release/tree/main/apk
 * 皮皮虾DMBox 弹幕支持
    * 设置 > 窗口预览 > 开启
    * https://t.me/pipixiawerun
    * vod_area:'bililivedanmu'
 * Cookie设置
    * Cookie获取方法 https://ghproxy.net/https://raw.githubusercontent.com/UndCover/PyramidStore/main/list.md
 * Cookie设置方法1: DR-PY 后台管理界面
    * CMS后台管理 > 设置中心 > 环境变量 > {"bili_cookie":"XXXXXXX","vmid":"XXXXXX"} > 保存
 * Cookie设置方法2: 手动替换Cookie
    * 底下代码 headers的
    * "Cookie":"$bili_cookie"
    * 手动替换为
    * "Cookie":"\u5c06\u83b7\u53d6\u7684Cookie\u9ecf\u8d34\u5728\u8fd9"
 */

var rule = {
    title:'\u54d4\u54e9\u76f4\u64ad',
    host:'https://api.live.bilibili.com',
    homeUrl:'/xlive/web-interface/v1/second/getUserRecommend?page=1&page_size=30&platform=web',//用于"\u5206\u7c7b\u83b7\u53d6"和"\u63a8\u8350\u83b7\u53d6"
    url:'/xlive/web-interface/v1/second/getList?platform=web&parent_area_id=fyclass&area_id=fyfilter&sort_type=online&page=fypage',
    class_name:'\u751f\u6d3b&\u7f51\u6e38&\u624b\u6e38&\u5355\u673a\u6e38\u620f&\u5a31\u4e50&\u7535\u53f0&\u865a\u62df\u4e3b\u64ad&\u804a\u5929\u5ba4&\u77e5\u8bc6&\u8d5b\u4e8b&\u5e2e\u6211\u73a9&\u4e92\u52a8\u73a9\u6cd5&\u8d2d\u7269',
    class_url:'10&2&3&6&1&5&9&14&11&13&301&15&300',
    filterable: 1,
    filter_url: '{{fl.area}}',
    filter_def:{
        10:{area:'624'},
        2:{area:'86'},
        3:{area:'35'},
        6:{area:'236'},
        1:{area:'21'},
        5:{area:'190'},
        9:{area:'744'},
        14:{area:'818'},
        11:{area:'376'},
        13:{area:'562'},
        301:{area:'301000'},
        15:{area:''},
        300:{area:'300000'}
    },
    filter: {
        "10":[{"key":"area","name":"\u5206\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u7535\u5b50\u69a8\u83dc","v":"624"},{"n":"\u751f\u6d3b\u5206\u4eab","v":"646"},{"n":"\u804a\u5929\u4ea4\u53cb","v":"825"},{"n":"\u624b\u5de5\u7ed8\u753b","v":"627"},{"n":"\u60c5\u611f","v":"623"},{"n":"\u6237\u5916","v":"368"},{"n":"\u840c\u5ba0","v":"369"},{"n":"\u8fd0\u52a8","v":"628"},{"n":"\u7f8e\u98df","v":"367"},{"n":"\u65f6\u5c1a","v":"378"},{"n":"\u6c89\u6d78\u4f53\u9a8c","v":"827"}]}],
        "2":[{"key":"area","name":"\u5206\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u82f1\u96c4\u8054\u76df","v":"86"},{"n":"\u65e0\u754f\u5951\u7ea6","v":"329"},{"n":"CS:GO","v":"89"},{"n":"APEX\u82f1\u96c4","v":"240"},{"n":"\u6c38\u52ab\u65e0\u95f4","v":"666"},{"n":"\u7a7f\u8d8a\u706b\u7ebf","v":"88"},{"n":"\u547d\u8fd0\u65b9\u821f","v":"590"},{"n":"DOTA2","v":"92"},{"n":"\u5403\u9e21\u884c\u52a8","v":"80"},{"n":"\u9003\u79bb\u5854\u79d1\u592b","v":"252"},{"n":"\u4f20\u5947","v":"695"},{"n":"DNF","v":"78"},{"n":"\u5361\u62c9\u5f7c\u4e18","v":"782"},{"n":"\u5e55\u540e\u9ad8\u624b","v":"774"},{"n":"\u751f\u6b7b\u72d9\u51fb2","v":"575"},{"n":"\u6d1b\u5947\u82f1\u96c4\u4f20","v":"599"},{"n":"\u4e03\u65e5\u4e16\u754c","v":"857"},{"n":"\u6700\u7ec8\u5e7b\u60f314","v":"102"},{"n":"\u91cd\u751f\u8fb9\u7f18","v":"809"},{"n":"\u661f\u9645\u6218\u7532","v":"249"},{"n":"\u68a6\u4e09\u56fd","v":"710"},{"n":"\u82f1\u9b42\u4e4b\u5203","v":"690"},{"n":"\u5251\u7f513","v":"82"},{"n":"\u4ece\u519b","v":"829"},{"n":"\u5168\u6c11\u8857\u7bee","v":"845"},{"n":"\u94c1\u7532\u96c4\u5175","v":"691"},{"n":"\u65b0\u5929\u9f99\u516b\u90e8","v":"653"},{"n":"\u8d5b\u5c14\u53f7","v":"667"},{"n":"\u9020\u68a6\u897f\u6e38","v":"668"},{"n":"\u6d1b\u514b\u738b\u56fd","v":"669"},{"n":"\u95ee\u9053","v":"670"},{"n":"\u8bdb\u4ed9\u4e16\u754c","v":"654"},{"n":"\u5927\u8bdd\u897f\u6e38","v":"652"},{"n":"\u5947\u8ff9MU","v":"683"},{"n":"\u6c38\u6052\u4e4b\u5854","v":"684"},{"n":"QQ\u4e09\u56fd","v":"685"},{"n":"\u4eba\u95f4\u5730\u72f1","v":"677"},{"n":"\u5f69\u8679\u5c9b","v":"686"},{"n":"\u6d1b\u5947","v":"663"},{"n":"\u8dd1\u8dd1\u5361\u4e01\u8f66","v":"664"},{"n":"\u661f\u9645\u516c\u6c11","v":"658"},{"n":"Squad\u6218\u672f\u5c0f\u961f","v":"659"},{"n":"\u53cd\u6050\u7cbe\u82f1Online","v":"629"},{"n":"\u521b\u4e16\u6218\u8f66","v":"705"},{"n":"\u88c5\u7532\u6218\u4e89","v":"642"},{"n":"\u5b88\u671b\u5148\u950b","v":"87"},{"n":"\u963f\u5c14\u6bd4\u6069","v":"639"},{"n":"\u730e\u6740\u5bf9\u51b3","v":"600"},{"n":"CFHD","v":"472"},{"n":"\u6b66\u88c5\u7a81\u88ad","v":"634"},{"n":"300\u82f1\u96c4","v":"84"},{"n":"\u7089\u77f3\u4f20\u8bf4","v":"91"},{"n":"\u5251\u7f513\u7f18\u8d77","v":"499"},{"n":"\u8857\u5934\u7bee\u7403","v":"649"},{"n":"\u7efc\u5408\u5c04\u51fb","v":"601"},{"n":"\u5251\u7075","v":"505"},{"n":"\u9ed1\u8272\u6c99\u6f20","v":"632"},{"n":"\u5929\u6daf\u660e\u6708\u5200","v":"596"},{"n":"\u5192\u9669\u5c9b","v":"574"},{"n":"\u9006\u6218","v":"487"},{"n":"\u9b54\u517d\u4e89\u97383","v":"181"},{"n":"QQ\u98de\u8f66","v":"610"},{"n":"\u9b54\u517d\u4e16\u754c","v":"83"},{"n":"NBA2KOL2","v":"581"},{"n":"\u4f7f\u547d\u53ec\u5524:\u6218\u533a","v":"318"},{"n":"\u5766\u514b\u4e16\u754c","v":"115"},{"n":"\u6218\u8230\u4e16\u754c","v":"248"},{"n":"\u6218\u4e89\u96f7\u9706","v":"316"},{"n":"\u6218\u610f","v":"383"},{"n":"\u98ce\u66b4\u82f1\u96c4","v":"114"},{"n":"\u661f\u9645\u4e89\u97382","v":"93"},{"n":"\u5200\u5854\u81ea\u8d70\u68cb","v":"239"},{"n":"\u5821\u5792\u4e4b\u591c","v":"164"},{"n":"\u67aa\u795e\u7eaa","v":"251"},{"n":"\u4e09\u56fd\u6740","v":"81"},{"n":"\u9f99\u4e4b\u8c37","v":"112"},{"n":"\u5e7b\u60f3\u5168\u660e\u661f","v":"176"},{"n":"\u6000\u65e7\u7f51\u6e38","v":"288"},{"n":"\u65b0\u6e38\u524d\u77bb","v":"298"},{"n":"\u661f\u6218\u524d\u591c\uff1a\u6668\u66e6","v":"331"},{"n":"\u6d41\u653e\u4e4b\u8def","v":"551"},{"n":"FPS\u6c99\u76d2","v":"633"},{"n":"\u6c38\u6052\u8f6e\u56de","v":"459"},{"n":"\u6fc0\u62182","v":"607"},{"n":"\u5176\u4ed6\u7f51\u6e38","v":"107"},{"n":"\u84dd\u8272\u534f\u8bae","v":"760"},{"n":"The Finals","v":"846"}]}],
        "3":[{"key":"area","name":"\u5206\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u738b\u8005\u8363\u8000","v":"35"},{"n":"\u548c\u5e73\u7cbe\u82f1","v":"256"},{"n":"\u539f\u795e","v":"321"},{"n":"\u5d29\u574f\uff1a\u661f\u7a79\u94c1\u9053","v":"549"},{"n":"\u7b2c\u4e94\u4eba\u683c","v":"163"},{"n":"\u7edd\u533a\u96f6","v":"662"},{"n":"LOL\u624b\u6e38","v":"395"},{"n":"\u660e\u65e5\u65b9\u821f","v":"255"},{"n":"\u9ece\u660e\u89c9\u9192\uff1a\u751f\u673a","v":"479"},{"n":"\u86cb\u4ed4\u6d3e\u5bf9","v":"571"},{"n":"\u5143\u68a6\u4e4b\u661f","v":"822"},{"n":"\u95ea\u8000\uff01\u4f18\u4fca\u5c11\u5973","v":"805"},{"n":"\u767d\u8346\u56de\u5eca","v":"849"},{"n":"\u5143\u6c14\u9a91\u58eb\u524d\u4f20","v":"850"},{"n":"\u5149\u9699\u89e3\u8bed","v":"853"},{"n":"\u94a2\u5c9a","v":"856"},{"n":"\u4f17\u795e\u6d3e\u5bf9","v":"861"},{"n":"\u6781\u54c1\u98de\u8f66\u5728\u7ebf\u79fb\u52a8\u7248","v":"852"},{"n":"\u5973\u795e\u5f02\u95fb\u5f55\uff1a\u591c\u5e55\u9b45\u5f71","v":"802"},{"n":"\u4f9d\u9732\u5e0c\u5c14\uff1a\u661f\u6653","v":"838"},{"n":"\u65af\u9732\u5fb7","v":"797"},{"n":"\u5343\u5e74\u4e4b\u65c5","v":"806"},{"n":"\u767d\u591c\u6781\u5149","v":"781"},{"n":"\u9006\u6c34\u5bd2\u624b\u6e38","v":"771"},{"n":"\u7387\u571f\u4e4b\u6ee8","v":"807"},{"n":"\u8424\u706b\u7a81\u51fb","v":"870"},{"n":"\u7eef\u8272\u56de\u54cd","v":"837"},{"n":"\u6708\u5706\u4e4b\u591c","v":"215"},{"n":"\u54c8\u5229\u6ce2\u7279\uff1a\u9b54\u6cd5\u89c9\u9192","v":"474"},{"n":"\u4e03\u4eba\u4f20\u5947","v":"823"},{"n":"\u5e7b\u5854","v":"550"},{"n":"\u661f\u4e4b\u7834\u6653","v":"799"},{"n":"\u91d1\u94f2\u94f2\u4e4b\u6218","v":"514"},{"n":"\u5c11\u5973\u524d\u7ebf2\uff1a\u8ffd\u653e","v":"832"},{"n":"\u6df1\u7a7a\u4e4b\u773c","v":"598"},{"n":"\u4ea4\u9519\u6218\u7ebf","v":"864"},{"n":"\u65e0\u671f\u8ff7\u9014","v":"675"},{"n":"\u8d85\u8fdb\u5316\u7269\u8bed2","v":"862"},{"n":"\u6676\u6838","v":"777"},{"n":"\u661f\u7403\u91cd\u542f","v":"828"},{"n":"\u5149\u9047","v":"687"},{"n":"\u6843\u6e90\u6df1\u5904\u6709\u4eba\u5bb6","v":"792"},{"n":"\u4e09\u56fd\u5fd7\u6218\u68cb\u7248","v":"756"},{"n":"\u4ee5\u95ea\u4eae\u4e4b\u540d","v":"755"},{"n":"\u5c18\u767d\u7981\u533a","v":"778"},{"n":"\u9b3c\u6ce3-\u5dc5\u5cf0\u4e4b\u6218","v":"470"},{"n":"\u9999\u80a0\u6d3e\u5bf9","v":"689"},{"n":"\u9ad8\u80fd\u82f1\u96c4","v":"783"},{"n":"\u4f7f\u547d\u53ec\u5524\u624b\u6e38","v":"386"},{"n":"\u5d29\u574f3","v":"40"},{"n":"\u851a\u84dd\u6863\u6848","v":"787"},{"n":"\u7b2c\u4e03\u53f2\u8bd7","v":"784"},{"n":"\u6e38\u620f\u738b\uff1a\u51b3\u6597\u94fe\u63a5","v":"407"},{"n":"\u6e38\u620f\u738b","v":"303"},{"n":"JJ\u6597\u5730\u4e3b","v":"724"},{"n":"\u9634\u9633\u5e08","v":"36"},{"n":"\u6b22\u4e50\u6597\u5730\u4e3b","v":"719"},{"n":"\u592a\u7a7a\u6740","v":"791"},{"n":"\u957f\u5b89\u5e7b\u60f3","v":"738"},{"n":"\u706b\u5f71\u5fcd\u8005\u624b\u6e38","v":"292"},{"n":"Fate/GO","v":"37"},{"n":"\u7efc\u5408\u68cb\u724c","v":"354"},{"n":"QQ\u98de\u8f66\u624b\u6e38","v":"154"},{"n":"\u51b3\u6218\uff01\u5e73\u5b89\u4eac","v":"140"},{"n":"\u72fc\u4eba\u6740","v":"41"},{"n":"\u4e09\u56fd\u6740\u79fb\u52a8\u7248","v":"352"},{"n":"\u78a7\u84dd\u822a\u7ebf","v":"113"},{"n":"\u5f71\u4e4b\u8bd7","v":"156"},{"n":"\u660e\u65e5\u4e4b\u540e","v":"189"},{"n":"\u91cd\u8fd4\u672a\u6765\uff1a1999","v":"761"},{"n":"\u73af\u884c\u65c5\u820d","v":"786"},{"n":"\u5e7b\u4e16\u4e0e\u5192\u9669","v":"813"},{"n":"\u90e8\u843d\u51b2\u7a81:\u7687\u5ba4\u6218\u4e89","v":"50"},{"n":"\u5965\u6bd4\u5c9b\u624b\u6e38","v":"661"},{"n":"\u5f39\u5f39\u5802","v":"734"},{"n":"\u96c0\u59ec","v":"214"},{"n":"\u516c\u4e3b\u8fde\u7ed3Re:Dive","v":"330"},{"n":"DNF\u624b\u6e38","v":"343"},{"n":"FIFA\u8db3\u7403\u4e16\u754c","v":"641"},{"n":"BanG Dream","v":"258"},{"n":"\u8352\u91ce\u4e71\u6597","v":"469"},{"n":"CF\u624b\u6e38","v":"333"},{"n":"\u6218\u53cc\u5e15\u5f25\u4ec0","v":"293"},{"n":"\u5929\u6daf\u660e\u6708\u5200\u624b\u6e38","v":"389"},{"n":"\u89e3\u5bc6\u6e38\u620f","v":"42"},{"n":"\u604b\u7231\u517b\u6210\u6e38\u620f","v":"576"},{"n":"\u6697\u9ed1\u7834\u574f\u795e\uff1a\u4e0d\u673d","v":"492"},{"n":"\u6697\u533a\u7a81\u56f4","v":"502"},{"n":"\u8dd1\u8dd1\u5361\u4e01\u8f66\u624b\u6e38","v":"265"},{"n":"\u975e\u4eba\u5b66\u56ed","v":"212"},{"n":"\u767e\u95fb\u724c","v":"286"},{"n":"\u732b\u548c\u8001\u9f20\u624b\u6e38","v":"269"},{"n":"\u574e\u516c\u9a91\u51a0\u5251","v":"442"},{"n":"\u5fcd\u8005\u5fc5\u987b\u6b7b3","v":"203"},{"n":"\u68a6\u5e7b\u897f\u6e38\u624b\u6e38","v":"342"},{"n":"\u822a\u6d77\u738b\u70ed\u8840\u822a\u7ebf","v":"504"},{"n":"\u5c11\u5973\u524d\u7ebf","v":"39"},{"n":"300\u5927\u4f5c\u6218","v":"688"},{"n":"\u5c11\u5973\u524d\u7ebf\uff1a\u4e91\u56fe\u8ba1\u5212","v":"525"},{"n":"\u6f2b\u5a01\u8d85\u7ea7\u6218\u4e89","v":"478"},{"n":"\u6469\u5c14\u5e84\u56ed\u624b\u6e38","v":"464"},{"n":"\u5b9d\u53ef\u68a6\u5927\u96c6\u7ed3","v":"493"},{"n":"\u5c0f\u52a8\u7269\u4e4b\u661f","v":"473"},{"n":"\u5929\u5730\u52ab\uff1a\u5e7d\u57ce\u518d\u4e34","v":"448"},{"n":"\u6f2b\u5a01\u5bf9\u51b3","v":"511"},{"n":"\u4e1c\u65b9\u5f52\u8a00\u5f55","v":"538"},{"n":"\u68a6\u5e7b\u6a21\u62df\u6218","v":"178"},{"n":"\u65f6\u7a7a\u730e\u4eba3","v":"643"},{"n":"\u4e09\u56fd\uff1a\u8c0b\u5b9a\u5929\u4e0b","v":"871"},{"n":"\u91cd\u8fd4\u5e1d\u56fd","v":"613"},{"n":"\u4f11\u95f2\u5c0f\u6e38\u620f","v":"679"},{"n":"\u5176\u4ed6\u624b\u6e38","v":"98"},{"n":"\u5c71\u6d77\u955c\u82b1","v":"821"},{"n":"\u5c0f\u51b0\u51b0\u4f20\u5947","v":"824"},{"n":"\u5192\u9669\u5c9b\u624b\u6e38","v":"796"},{"n":"\u65b0\u6e38\u8bc4\u6d4b","v":"274"},{"n":"\u5bf9\u5cd92","v":"863"}]}],
        "6":[{"key":"area","name":"\u5206\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u4e3b\u673a\u6e38\u620f","v":"236"},{"n":"\u5176\u4ed6\u5355\u673a","v":"235"},{"n":"\u72ec\u7acb\u6e38\u620f","v":"283"},{"n":"\u6000\u65e7\u6e38\u620f","v":"237"},{"n":"\u6050\u6016\u6e38\u620f","v":"276"},{"n":"\u5e7b\u517d\u5e15\u9c81","v":"866"},{"n":"\u731b\u517d\u6d3e\u5bf9","v":"384"},{"n":"\u547d\u8fd02","v":"277"},{"n":"FORZA \u6781\u9650\u7ade\u901f","v":"302"},{"n":"\u5361\u724c\u6f6e\u73a9","v":"854"},{"n":"\u6211\u7684\u4e16\u754c","v":"216"},{"n":"\u94c1\u62f38","v":"867"},{"n":"\u5168\u5883\u5c01\u95012","v":"243"},{"n":"\u96fe\u9501\u738b\u56fd","v":"869"},{"n":"\u690d\u7269\u5927\u6218\u50f5\u5c38","v":"309"},{"n":"\u6696\u96ea","v":"582"},{"n":"\u96c0\u9b42\u9ebb\u5c06","v":"803"},{"n":"\u602a\u7269\u730e\u4eba","v":"578"},{"n":"\u4f7f\u547d\u53ec\u552420","v":"282"},{"n":"\u751f\u5316\u5371\u673a","v":"721"},{"n":"\u6218\u5730\u98ce\u4e91","v":"597"},{"n":"\u683c\u6597\u6e38\u620f","v":"433"},{"n":"\u7cbe\u7075\u5b9d\u53ef\u68a6","v":"228"},{"n":"\u78a7\u84dd\u5e7b\u60f3GBR","v":"859"},{"n":"\u7ea2\u8272\u8b66\u62122","v":"693"},{"n":"\u7b56\u7565\u6e38\u620f","v":"570"},{"n":"\u827e\u5c14\u767b\u6cd5\u73af","v":"555"},{"n":"\u6697\u9ed1\u7834\u574f\u795e\u2163","v":"780"},{"n":"\u4e3a\u4e86\u543e\u738bII","v":"769"},{"n":"\u5b9d\u53ef\u68a6\u96c6\u6362\u5f0f\u5361\u724c\u6e38\u620f","v":"720"},{"n":"\u9965\u8352","v":"218"},{"n":"\u8352\u91ce\u5927\u9556\u5ba22","v":"226"},{"n":"\u585e\u5c14\u8fbe\u4f20\u8bf4","v":"308"},{"n":"\u65b9\u821f","v":"295"},{"n":"\u5e1d\u56fd\u65f6\u4ee34","v":"548"},{"n":"\u4f53\u80b2\u6e38\u620f","v":"500"},{"n":"Dark and Darker","v":"795"},{"n":"\u4ec1\u738b2","v":"313"},{"n":"\u53ea\u72fc","v":"245"},{"n":"\u6697\u9ed1\u7834\u574f\u795e","v":"535"},{"n":"FC24","v":"830"},{"n":"\u4ee5\u6492","v":"219"},{"n":"\u6cf0\u62c9\u745e\u4e9a","v":"593"},{"n":"\u9a91\u9a6c\u4e0e\u780d\u6740","v":"326"},{"n":"\u65af\u666e\u62c9\u90413","v":"694"},{"n":"\u523a\u5ba2\u4fe1\u6761","v":"227"},{"n":"Dread Hunger","v":"591"},{"n":"\u604b\u7231\u6a21\u62df\u6e38\u620f","v":"592"},{"n":"NBA2K","v":"362"},{"n":"\u6e38\u620f\u901f\u901a","v":"678"},{"n":"\u535a\u5fb7\u4e4b\u95e83","v":"385"},{"n":"\u5168\u9762\u6218\u4e89\uff1a\u6218\u95243","v":"594"},{"n":"\u53cc\u4eba\u6210\u884c","v":"446"},{"n":"\u8d5b\u535a\u670b\u514b2077","v":"402"},{"n":"\u7cd6\u8c46\u4eba","v":"357"},{"n":"\u805a\u4f1a\u6e38\u620f","v":"636"},{"n":"\u5168\u9762\u6218\u4e89","v":"257"},{"n":"\u5fb7\u5dde\u7535\u952f","v":"834"},{"n":"\u91cd\u751f\u7ec6\u80de","v":"426"},{"n":"\u8f90\u5c0476","v":"220"},{"n":"\u6218\u795e","v":"579"},{"n":"\u5339\u8bfa\u66f9\u7684\u8c0e\u8a00","v":"812"},{"n":"\u9b3c\u6ce35","v":"244"},{"n":"\u6050\u9b3c\u75c7","v":"387"},{"n":"\u6d88\u901d\u7684\u5149\u82922","v":"586"},{"n":"Roblox","v":"753"},{"n":"\u65e0\u4e3b\u4e4b\u57303","v":"273"},{"n":"\u8fb9\u5883","v":"763"},{"n":"\u7d22\u5c3c\u514bSuperStar","v":"844"},{"n":"\u80e1\u95f9\u53a8\u623f","v":"507"},{"n":"\u76d7\u8d3c\u4e4b\u6d77","v":"341"},{"n":"KARDS","v":"835"},{"n":"\u6536\u83b7\u65e53","v":"811"},{"n":"\u81f4\u547d\u516c\u53f8","v":"858"}]}],
        "1":[{"key":"area","name":"\u5206\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u840c\u5b85\u9886\u57df","v":"530"},{"n":"\u89c6\u9891\u5531\u89c1","v":"21"},{"n":"\u821e\u89c1","v":"207"},{"n":"\u989c\u503c","v":"145"},{"n":"\u8131\u53e3\u79c0","v":"868"}]}],
        "5":[{"key":"area","name":"\u5206\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5531\u89c1\u7535\u53f0","v":"190"},{"n":"\u804a\u5929\u7535\u53f0","v":"192"},{"n":"\u7537\u58f0\u7535\u53f0","v":"817"}]}],
        "9":[{"key":"area","name":"\u5206\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u865a\u62dfSinger","v":"744"},{"n":"\u865a\u62dfGamer","v":"745"},{"n":"\u865a\u62df\u58f0\u4f18","v":"746"},{"n":"\u865a\u62df\u7537V","v":"851"},{"n":"\u865a\u62df\u65e5\u5e38","v":"371"},{"n":"\u865a\u62dfAPEX","v":"789"},{"n":"\u865a\u62dfPK","v":"775"}]}],
        "14":[{"key":"area","name":"\u5206\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u4ea4\u53cb","v":"818"},{"n":"\u70b9\u5531","v":"819"},{"n":"\u5174\u8da3","v":"820"}]}],
        "11":[{"key":"area","name":"\u5206\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u793e\u79d1\u6cd5\u5f8b\u5fc3\u7406","v":"376"},{"n":"\u4eba\u6587\u5386\u53f2","v":"702"},{"n":"\u6821\u56ed\u5b66\u4e60","v":"372"},{"n":"\u804c\u573a\u00b7\u6280\u80fd","v":"377"},{"n":"\u79d1\u6280","v":"375"},{"n":"\u79d1\u5b66\u79d1\u666e","v":"701"}]}],
        "13":[{"key":"area","name":"\u5206\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u6e38\u620f\u8d5b\u4e8b","v":"561"},{"n":"\u4f53\u80b2\u8d5b\u4e8b","v":"562"},{"n":"\u8d5b\u4e8b\u7efc\u5408","v":"563"}]}],
        "301":[{"key":"area","name":"\u5206\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u70ed\u95e8\u5e2e\u73a9","v":"301000"},{"n":"\u624b\u6e38\u5e2e\u73a9","v":"301002"},{"n":"\u7f51\u6e38\u5e2e\u73a9","v":"301003"},{"n":"\u5355\u673a\u5e2e\u73a9","v":"301004"}]}],
        "15":[{"key":"area","name":"\u5206\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u7ade\u6280\u73a9\u6cd5","v":"815"},{"n":"\u517b\u6210\u73a9\u6cd5","v":"840"},{"n":"\u68cb\u724c\u73a9\u6cd5","v":"841"},{"n":"\u4f11\u95f2\u73a9\u6cd5","v":"816"},{"n":"\u641e\u7b11\u6574\u86ca","v":"842"}]}]
        // "300":[{"key":"area","name":"\u5206\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u8d2d\u7269","v":"300000"}]}]
    },
    detailUrl:'https://live.bilibili.com/fyid',//二级详情拼接链接(json格式用)
    // detailUrl:'https://api.live.bilibili.com/xlive/web-room/v1/playUrl/playUrl?cid=fyid&platform=h5&otype=json&quality=0',//二级详情拼接链接(json格式用)
    // searchUrl:'/x/web-interface/search/type?__refresh__=true&page=fypage&page_size=42&order=online&platform=pc&highlight=1&single_column=0&keyword=**&search_type=live&dynamic_offset=0&preload=true',
    searchUrl:'https://api.bilibili.com/x/web-interface/search/type?search_type=live&keyword=**&page=fypage',
    searchable:2,
    quickSearch:0,
    headers:{
        "User-Agent":"PC_UA",
        "Referer": "https://www.bilibili.com",
        // "Cookie":"$bili_cookie"
        "Cookie":"https://ghproxy.net/https://raw.githubusercontent.com/FongMi/CatVodSpider/main/txt/cookie.txt"
    },
    timeout:5000,
    limit:8,
    play_parse:true,
    // play_json:[{re:'*', json:{jx:0, parse:1,header:JSON.stringify({"user-agent":"Mozilla/5.0 (Linux; U; Android 9; zh-CN; MI 9 Build/PKQ1.181121.001) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/57.0.2987.108 UCBrowser/12.5.5.1035 Mobile Safari/537.36"})}}],
    // play_json:[{re:'*', json:{jx:0, parse:1,header:JSON.stringify({"user-agent":"uc_ua"})}}],
    // play_json:0,
    lazy:`js:
        let ids = input.split('_');
        let dan = 'https://api.bilibili.com/x/v1/dm/list.so?oid=' + ids[1];
        let result = {};
        let iurl = 'https://api.live.bilibili.com/room/v1/Room/playUrl?cid=' + ids[1] + '&' + ids[0];
        let html = request(iurl);
        let jRoot = JSON.parse(html);
        let jo = jRoot['data'];
        let ja = jo['durl'];
        let purl = '';
        if (ja.length > 0) {
            purl = ja[0]['url']
        }
        result['parse'] = 0;
        result['playUrl'] = '';
        result['url'] = unescape(purl);
        result['header'] = {
            Referer: 'https://live.bilibili.com',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/86.0.4240.198 Safari/537.36'
        };
        result['danmaku'] = dan;
        if (/h5/.test(ids[0])) {
            result['contentType'] = '';
            input = result
        } else {
            result['contentType'] = 'video/x-flv';
            input = result
        }
    `,
    double:false,
    推荐:'*',
    // 一级:'json:data.list;title;system_cover;uname;roomid',
    一级: `js:
        var d = [];
        let html = request(input);
        html = JSON.parse(html).data.list;
        html.forEach(it => {
            let pic = it.system_cover;
            if (pic.startsWith('/')) {
                pic = urljoin2(input, pic)
            }
            d.push({
                title: it.title,
                img: pic,
                desc: '\u1f441' + it.watched_show.text_small + '  \u1f199' + it.uname,
                url: it.roomid
            })
        });
        setResult(d);
    `,
    // 二级:'*',
    二级:"js:let aid=input.match(/\\/(\\d+)/)[1];log(aid);let html=request('https://api.live.bilibili.com/room/v1/Room/get_info?room_id='+aid);let jo=JSON.parse(html).data;let title=jo['title'];let pic=jo['keyframe'];let desc=jo['description'];let dire=jo['uid'];let typeName=jo['area_name'];let remark='\u5728\u7ebf\u4eba\u6570:'+jo['online'];let vod={vod_id:aid,vod_name:title,vod_pic:pic,type_name:typeName,vod_area:'bililivedanmu',vod_remarks:remark,vod_actor:'\u76f4\u64ad\u95f4id-'+aid,vod_director:dire,vod_content:desc};vod['vod_play_from']='B\u7ad9';vod['vod_play_url']='flv\u7ebf\u8def\u539f\u753b$platform=web&quality=4_'+aid+'#flv\u7ebf\u8def\u9ad8\u6e05$platform=web&quality=3_'+aid+'#h5\u7ebf\u8def\u539f\u753b$platform=h5&quality=4_'+aid+'#h5\u7ebf\u8def\u9ad8\u6e05$platform=h5&quality=3_'+aid;VOD=vod;",
    // 搜索:'json:data.result.live_room;title;cover;uname;roomid',
    搜索:'js:let html=request(input);let msg=JSON.parse(html).message;if(msg!=="0"){VODS=[{vod_name:KEY+"\u27a2"+msg,vod_id:"no_data",vod_remarks:"\u522b\u70b9,\u7f3a\u5c11bili_cookie",vod_pic:"https://ghproxy.net/https://raw.githubusercontent.com/hjdhnx/dr_py/main/404.jpg"}]}else{let videos=[];let vodList=JSON.parse(html).data.result.live_room;vodList.forEach(function(vod){let aid=vod["roomid"];let title="\u76f4\u64ad\u95f4\uff1a"+vod["title"].replace(\'<em class="keyword">\',"").replace("</em>","");let img="https:"+vod["user_cover"];let remark=vod["watched_show"]["text_small"]+"  "+vod["uname"];videos.push({vod_id:aid,vod_name:title,vod_pic:img,vod_remarks:remark})});VODS=videos}',
    // 预处理:'if(rule_fetch_params.headers.Cookie.startsWith("http")){rule_fetch_params.headers.Cookie=fetch(rule_fetch_params.headers.Cookie);setItem(RULE_CK,cookie)};log(rule_fetch_params.headers.Cookie)',
}