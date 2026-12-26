var rule = {
    title:'\u864e\u7259\u76f4\u64ad',
    host:'https://www.huya.com',
    homeUrl:'/cache.php?m=LiveList&do=getLiveListByPage&gameId=2168&tagAll=0&page=1',//用于"\u5206\u7c7b\u83b7\u53d6"和"\u63a8\u8350\u83b7\u53d6"
    url:'/cache.php?m=LiveList&do=getLiveListByPage&gameId=fyfilter&tagAll=0&page=fypage',
    class_name:'\u5a31\u4e50&\u7f51\u6e38&\u5355\u673a&\u624b\u6e38',
    class_url:'8&1&2&3',
    // detailUrl:'https://m.huya.com/fyid',//二级详情拼接链接(json格式用)
    detailUrl:'http://live.yj1211.work/api/live/getRoomInfo?uid=&platform=huya&roomId=fyid',//二级详情拼接链接(json格式用)
    filterable: 1,
    filter_url: '{{fl.cateId}}',
    filter_def:{
        8:{cateId:'2135'},
        1:{cateId:'1'},
        2:{cateId:'1732'},
        3:{cateId:'2336'}
    },
    filter:{
        "8":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u4e00\u8d77\u770b","v":"2135"},{"n":"\u661f\u79c0","v":"1663"},{"n":"\u6237\u5916","v":"2165"},{"n":"\u4e8c\u6b21\u5143","v":"2633"},{"n":"\u865a\u62df\u5076\u50cf","v":"6055"},{"n":"\u65c5\u6e38","v":"6791"},{"n":"\u5a31\u4e50\u5929\u5730","v":"100022"},{"n":"\u4ea4\u53cb","v":"4079"},{"n":"\u7ec4\u961f","v":"5367"},{"n":"\u5403\u559d\u73a9\u4e50","v":"100044"},{"n":"\u539f\u521b","v":"6861"},{"n":"\u864e\u7259\u6587\u5316","v":"4089"},{"n":"\u4f53\u80b2","v":"2356"},{"n":"\u864e\u7259\u5730\u65b9","v":"5123"},{"n":"\u989c\u503c","v":"2168"},{"n":"\u97f3\u4e50","v":"3793"},{"n":"\u8da3\u5206\u4eab","v":"5883"},{"n":"\u4e00\u8d77\u4e70","v":"7759"},{"n":"\u79d1\u6280","v":"2408"}]}],
        "1":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u82f1\u96c4\u8054\u76df","v":"1"},{"n":"CS2","v":"862"},{"n":"\u7a7f\u8d8a\u706b\u7ebf","v":"4"},{"n":"lol\u4e91\u9876\u4e4b\u5f08","v":"5485"},{"n":"\u65e0\u754f\u5951\u7ea6","v":"5937"},{"n":"\u4ece\u519b","v":"7079"},{"n":"CFHD","v":"6079"},{"n":"\u9006\u6218","v":"135"},{"n":"\u7089\u77f3\u4f20\u8bf4","v":"393"},{"n":"DOTA2","v":"7"},{"n":"\u5730\u4e0b\u57ce\u4e0e\u52c7\u58eb","v":"2"},{"n":"\u9b54\u517d\u4e16\u754c","v":"8"},{"n":"\u5766\u514b\u4e16\u754c","v":"802"},{"n":"DOTA1","v":"6"},{"n":"\u68a6\u4e09\u56fd","v":"489"},{"n":"\u9b54\u517d\u4e89\u97383","v":"4615"},{"n":"\u95ee\u9053","v":"107"},{"n":"\u547d\u8fd0\u65b9\u821f","v":"3058"},{"n":"QQ\u98de\u8f66","v":"9"},{"n":"\u661f\u9645\u4e89\u9738","v":"5"},{"n":"\u7f51\u6e38\u7ade\u6280","v":"100023"},{"n":"\u66b4\u96ea\u4e13\u533a","v":"100043"},{"n":"\u5c04\u51fb\u7efc\u5408\u6e38\u620f","v":"100141"},{"n":"\u5f69\u8679\u5c9bOnline","v":"683"},{"n":"\u5192\u9669\u5c9b","v":"2243"},{"n":"\u519b\u4e8b\u6e38\u620f","v":"100133"},{"n":"\u6697\u9ed1\u7834\u574f\u795e","v":"1123"},{"n":"\u5251\u7075","v":"897"},{"n":"\u8bdb\u4ed93","v":"1646"},{"n":"\u70ed\u8840\u6c5f\u6e56","v":"387"},{"n":"\u8d77\u51e1\uff1a\u7fa4\u96c4\u9010\u9e7f","v":"1612"},{"n":"\u82f1\u9b42\u4e4b\u5203","v":"1830"},{"n":"\u795e\u6b664\u7535\u8111\u7248","v":"3227"},{"n":"\u9f99\u4e4b\u8c37","v":"15"},{"n":"\u7089\u77f3\u6218\u68cb","v":"5751"},{"n":"\u5168\u6c11\u8857\u7bee","v":"9519"},{"n":"\u6c38\u6052\u4e4b\u5854","v":"446"},{"n":"\u6b66\u6797\u5916\u4f20\u4e00\u4e16\u7434\u7f18","v":"1661"},{"n":"\u5168\u5883\u5c01\u95012","v":"5023"},{"n":"\u4f53\u80b2\u6e38\u620f","v":"100135"},{"n":"\u5168\u7403\u4f7f\u547d","v":"939"},{"n":"\u4e5d\u9634\u771f\u7ecf","v":"1009"},{"n":"\u9006\u6c34\u5bd2","v":"2952"},{"n":"\u5f81\u9014","v":"2715"},{"n":"\u5bfb\u4ed9","v":"734"},{"n":"\u5927\u8bdd\u897f\u6e38\uff1a\u5f52\u6765","v":"8239"},{"n":"\u67aa\u795e\u7eaa","v":"496"},{"n":"\u6218\u8230\u4e16\u754c","v":"1947"},{"n":"\u53cd\u6050\u7cbe\u82f1Online","v":"1918"},{"n":"\u751f\u6b7b\u72d9\u51fb","v":"2471"},{"n":"\u5343\u5e743","v":"878"},{"n":"\u8352\u91ce\u884c\u52a8PC\u7248","v":"3185"},{"n":"QQ\u4e09\u56fd","v":"1090"},{"n":"\u8dd1\u8dd1\u5361\u4e01\u8f66","v":"162"},{"n":"QQ\u534e\u590f","v":"1878"},{"n":"\u8857\u5934\u7bee\u7403","v":"206"},{"n":"\u65b0\u98de\u98de(FlyFF)","v":"1582"},{"n":"\u6218\u4e89\u96f7\u9706","v":"624"},{"n":"\u5766\u514b\u5927\u6218","v":"4359"},{"n":"\u9020\u68a6\u897f\u6e38OL","v":"6815"},{"n":"\u5fa1\u9f99\u5728\u5929","v":"675"},{"n":"\u5929\u6daf\u660e\u6708\u5200","v":"1219"},{"n":"\u5929\u7ffc\u51b3","v":"779"},{"n":"\u94c1\u7532\u96c4\u5175","v":"2765"},{"n":"\u8bdb\u4ed9\u4e16\u754c","v":"7749"},{"n":"\u661f\u9645\u6218\u7532","v":"627"},{"n":"\u6d41\u653e\u4e4b\u8def","v":"427"},{"n":"\u5168\u7403\u4f7f\u547d3","v":"2953"},{"n":"\u5e0c\u671bOL","v":"1161"},{"n":"\u5200\u5251\u82f1\u96c4","v":"915"},{"n":"\u65b0\u5251\u4fa0\u60c5\u7f18","v":"586"},{"n":"FIFA Online\u7cfb\u5217","v":"100079"},{"n":"\u751f\u6b7b\u72d9\u51fb2","v":"6091"},{"n":"NBA2KOL\u7cfb\u5217","v":"3959"},{"n":"QQ\u81ea\u7531\u5e7b\u60f3","v":"1862"},{"n":"\u5929\u4e0b","v":"1597"},{"n":"\u53cd\u6050\u884c\u52a8online","v":"861"},{"n":"\u82f1\u96c4\u5e74\u4ee33","v":"1232"},{"n":"\u5929\u5802","v":"1966"},{"n":"\u68a6\u60f3\u4e16\u754c3","v":"486"},{"n":"\u5251\u7f513","v":"900"},{"n":"\u4f7f\u547d\u53ec\u5524\uff1a\u6218\u533a","v":"5911"},{"n":"\u5927\u8bdd\u897f\u6e382","v":"2975"},{"n":"\u6d1b\u5947\u82f1\u96c4\u4f20","v":"432"},{"n":"\u68a6\u5e7b\u8bdb\u4ed92","v":"488"},{"n":"QQ\u5e7b\u60f3","v":"2419"},{"n":"\u706b\u7ebf\u7cbe\u82f1","v":"2550"},{"n":"\u5b8c\u7f8e\u4e16\u754c\uff1a\u8bf8\u795e\u4e4b\u6218","v":"7217"},{"n":"DJMAX\u4e09\u90e8\u66f2","v":"1122"},{"n":"\u6597\u6218\u795e","v":"591"},{"n":"QQ\u97f3\u901f","v":"1085"},{"n":"\u4e1d\u8def\u4f20\u8bf42","v":"1026"},{"n":"\u9ebb\u8fa3\u6c5f\u6e56Online","v":"43"},{"n":"\u5b88\u671b\u5148\u950b\u5f52\u6765","v":"2174"},{"n":"\u5f81\u90142","v":"677"},{"n":"\u6218\u610f","v":"2599"},{"n":"\u6ce1\u6ce1\u5802","v":"440"},{"n":"\u65b0\u5929\u9f99\u516b\u90e8","v":"5671"},{"n":"QQ\u5e7b\u60f3\u4e16\u754c","v":"2897"},{"n":"\u6fc0\u62182","v":"406"},{"n":"QQ\u70ab\u821e","v":"2440"},{"n":"\u5929\u4e66\u5947\u8c08","v":"2225"},{"n":"\u897f\u6e383","v":"200"},{"n":"\u65e0\u9650\u6cd5\u5219","v":"3189"},{"n":"\u5168\u9762\u6218\u4e89\uff1a\u7ade\u6280\u573a","v":"5901"},{"n":"KARDS","v":"8261"},{"n":"\u6781\u5149\u4e16\u754c \u5f11\u795e\u4f20","v":"514"},{"n":"\u9886\u5730\u4eba\u751f","v":"2282"},{"n":"\u5fcd\u8005\u6751\u5927\u62182","v":"2369"},{"n":"\u52b2\u821e\u56e2","v":"2420"},{"n":"\u593a\u5b9d\u4f20\u4e16","v":"772"},{"n":"\u6218\u5730\u4e4b\u738b","v":"618"},{"n":"\u738b\u6743\u4e0e\u81ea\u7531","v":"9987"},{"n":"\u771f\u00b7\u4e09\u56fd\u65e0\u53ccOL","v":"324"},{"n":"\u5723\u6597\u58eb\u661f\u77e2ol","v":"1652"},{"n":"\u65b0\u5029\u5973\u5e7d\u9b42","v":"1579"},{"n":"\u5929\u8c15","v":"1899"},{"n":"QQ\u4ed9\u4fa0\u4f20","v":"2291"},{"n":"Governor of Poker 3","v":"2423"}]}],
        "2":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5929\u5929\u5403\u9e21","v":"2793"},{"n":"\u6c38\u52ab\u65e0\u95f4","v":"6219"},{"n":"\u4e3b\u673a\u6e38\u620f","v":"100032"},{"n":"\u5e7b\u517d\u5e15\u9c81","v":"9961"},{"n":"\u4e92\u52a8\u70b9\u64ad","v":"5907"},{"n":"\u6211\u7684\u4e16\u754c","v":"1732"},{"n":"\u65b9\u821f","v":"1997"},{"n":"\u5355\u673a\u70ed\u6e38","v":"100002"},{"n":"\u6000\u65e7\u6e38\u620f","v":"100125"},{"n":"\u9003\u79bb\u5854\u79d1\u592b","v":"3493"},{"n":"\u751f\u5316\u5371\u673a4\u91cd\u5236\u7248","v":"8013"},{"n":"\u6050\u60e7\u4e4b\u95f4","v":"6679"},{"n":"\u6e2f\u8be1\u5b9e\u5f55","v":"5853"},{"n":"\u4fc4\u7f57\u65af\u9493\u9c7c4","v":"5495"},{"n":"\u5b8c\u86cb\uff01\u6211\u88ab\u7f8e\u5973\u5305\u56f4\u4e86\uff01","v":"10199"},{"n":"Dread Hunger","v":"7601"},{"n":"\u90e8\u843d\uff1a\u4e0a\u5347","v":"1318"},{"n":"Apex\u82f1\u96c4","v":"5011"},{"n":"\u4e92\u52a8\u5267\u6e38","v":"6919"},{"n":"\u9965\u8352","v":"74"},{"n":"\u827e\u5c14\u767b\u6cd5\u73af","v":"5801"},{"n":"DayZ\u72ec\u7acb\u7248","v":"1125"},{"n":"\u7f57\u5e03\u4e50\u601d","v":"5771"},{"n":"\u9a91\u9a6c\u4e0e\u780d\u6740\u7cfb\u5217","v":"4783"},{"n":"\u6d1b\u514b\u738b\u56fd","v":"2864"},{"n":"Among Us","v":"6163"},{"n":"\u5367\u9f99\uff1a\u82cd\u5929\u9668\u843d","v":"7859"},{"n":"\u731b\u517d\u6d3e\u5bf9","v":"6165"},{"n":"\u602a\u7269\u730e\u4eba\uff1a\u5d1b\u8d77","v":"6479"},{"n":"\u602a\u7269\u730e\u4eba\u7269\u8bed","v":"7101"},{"n":"\u65e0\u4eba\u6df1\u7a7a","v":"2566"},{"n":"\u585e\u5c14\u8fbe\u4f20\u8bf4\uff1a\u738b\u56fd\u4e4b\u6cea","v":"7883"},{"n":"\u6050\u9b3c\u75c7","v":"6205"},{"n":"\u6b27\u6d32\u5361\u8f66\u6a21\u62df","v":"475"},{"n":"\u6781\u9650\u7ade\u901f\uff1a\u5730\u5e73\u7ebf","v":"2634"},{"n":"\u6d77\u8d3c\u738b \u5bfb\u79d8\u4e16\u754c","v":"5097"},{"n":"Dark and Darker","v":"7905"},{"n":"SCUM","v":"4245"},{"n":"\u6218\u57305","v":"4371"},{"n":"\u7eb8\u4eba","v":"5257"},{"n":"\u661f\u7a7a","v":"7857"},{"n":"\u53ea\u72fc\uff1a\u5f71\u901d\u4e8c\u5ea6","v":"4505"},{"n":"\u68ee\u6797\u4e4b\u5b50","v":"7943"},{"n":"\u4ec1\u738b2","v":"5795"},{"n":"\u539f\u5b50\u4e4b\u5fc3","v":"7925"},{"n":"\u76d7\u8d3c\u4e4b\u6d77","v":"3641"},{"n":"\u4ed9\u5251\u5947\u4fa0\u4f20\u4e03","v":"6509"},{"n":"\u661f\u7403\u5927\u6218\u7cfb\u5217","v":"554"},{"n":"\u97f3\u4e50\u6e38\u620f","v":"2761"},{"n":"\u96fe\u9501\u738b\u56fd","v":"9965"},{"n":"\u521b\u4e16\u7406\u60f3\u4e61","v":"6137"},{"n":"\u5f52\u5bb6\u5f02\u9014","v":"2949"},{"n":"\u5e1d\u56fd\u795e\u8bdd","v":"6821"},{"n":"\u9b3c\u8c37\u516b\u8352","v":"6571"},{"n":"\u6700\u7ec8\u5e7b\u60f37\uff1a\u91cd\u5236\u7248","v":"5809"},{"n":"\u91cd\u751f\u8fb9\u7f18","v":"6201"},{"n":"\u5176\u4ed6\u5355\u673a","v":"3069"},{"n":"\u53cd\u8f6c21\u514b","v":"10013"},{"n":"\u6218\u795e\uff1a\u8bf8\u795e\u9ec4\u660f","v":"7771"},{"n":"\u751c\u871c\u4e4b\u5bb6","v":"6739"},{"n":"\u535a\u5fb7\u4e4b\u95e83","v":"6147"},{"n":"\u53cc\u4eba\u6210\u884c","v":"6737"},{"n":"\u5168\u9762\u6218\u4e89","v":"3521"},{"n":"\u970d\u683c\u6c83\u8328\u4e4b\u9057","v":"7881"},{"n":"\u6d88\u901d\u7684\u5149\u82922","v":"7581"},{"n":"\u8352\u91ce\u5927\u9556\u5ba22","v":"4319"},{"n":"\u6d77\u5e95\u5927\u4f5c\u6218","v":"3101"},{"n":"\u81f4\u547d\u516c\u53f8","v":"9959"},{"n":"\u5f08\u4ed9\u724c","v":"7871"},{"n":"\u5e1d\u56fd\u65f6\u4ee34","v":"4835"},{"n":"\u6e21\u795e\u8bb0","v":"6231"},{"n":"\u745e\u5947\u4e0e\u53ee\u5f53","v":"2455"},{"n":"\u5e7d\u7075\u7ebf\uff1a\u4e1c\u4eac","v":"7669"},{"n":"\u770b\u95e8\u72d7\uff1a\u519b\u56e2","v":"6155"},{"n":"\u78a7\u84dd\u5e7b\u60f3\uff1aVersus","v":"5869"},{"n":"\u6218\u952440K\uff1a\u6697\u6f6e","v":"3016"},{"n":"\u78a7\u84dd\u5e7b\u60f3\uff1aRelink","v":"10215"},{"n":"\u56db\u6d77\u5144\u5f1f","v":"5995"},{"n":"\u5965\u5947\u4f20\u8bf4","v":"2848"},{"n":"\u80b2\u78a7\u6e38\u620f","v":"100139"},{"n":"\u626b\u96f7","v":"2349"},{"n":"\u4e09\u56fd\u5fd7","v":"2270"},{"n":"\u6c99\u76d2\u4e0e\u526f\u672c","v":"9151"},{"n":"\u7981\u95ed\u6c42\u751f","v":"6065"},{"n":"\u771f\u4e09\u56fd\u65e0\u53cc","v":"1599"},{"n":"\u77f3\u6cb9\u9a9a\u52a8","v":"2585"},{"n":"\u82f1\u7075\u795e\u6bbf","v":"6609"},{"n":"\u4ed9\u5251\u5947\u4fa0\u4f20\u56db","v":"1659"},{"n":"\u6697\u9ed1\u5730\u7262","v":"2384"},{"n":"\u6d41\u661f\u8774\u8776\u5251","v":"426"},{"n":"\u6076\u9b54\u4e4b\u9b42","v":"6151"},{"n":"\u602a\u7269\u730e\u4eba\u4e16\u754c","v":"3519"},{"n":"\u4e09\u56fd\u5fd7\u66f9\u64cd\u4f20","v":"2592"},{"n":"\u6740\u622e\u5c16\u5854","v":"3601"},{"n":"\u6700\u7ec8\u5e7b\u60f3\uff1a\u8d77\u6e90","v":"7653"},{"n":"\u592a\u8352\u521d\u5883","v":"7685"},{"n":"\u4e5d\u9704\u7f33\u795e\u8bb0","v":"5941"},{"n":"\u9a6c\u91cc\u5965\u8d5b\u8f668","v":"5947"},{"n":"\u6a21\u62df\u4eba\u751f4","v":"6607"},{"n":"\u8857\u673a\u6e38\u620f","v":"5999"},{"n":"\u6781\u54c1\u98de\u8f66\u7cfb\u5217","v":"1307"},{"n":"\u6454\u8de4\u57ce\u5927\u4e71\u6597","v":"7773"},{"n":"\u963f\u5c14\u6bd4\u6069","v":"8115"},{"n":"\u4f7f\u547d\u53ec\u5524\u7cfb\u5217","v":"100137"},{"n":"\u7cbe\u7075\u4e0e\u8424\u706b\u610f\u5fd7","v":"5895"},{"n":"\u5b9d\u53ef\u68a6\uff1a\u5251\u76fe","v":"5715"},{"n":"\u6d41\u653e\u8005\u67ef\u5357","v":"2772"},{"n":"\u5168\u9762\u6218\u4e89\uff1a\u4e09\u56fd","v":"3004"},{"n":"\u8fb9\u5883","v":"4779"},{"n":"\u9ece\u660e\u4f20\u8bf4","v":"39"},{"n":"\u5bf9\u9a6c\u5c9b\u4e4b\u9b42","v":"6039"},{"n":"\u54c8\u8fea\u65af","v":"6153"},{"n":"\u6700\u7ec8\u5e7b\u60f316","v":"7869"},{"n":"\u7cd6\u8c46\u4eba\uff1a\u7ec8\u6781\u6dd8\u6c70\u8d5b","v":"6083"},{"n":"\u6234\u68ee\u7403\u8ba1\u5212","v":"6523"},{"n":"\u9713\u8679\u6df1\u6e0a","v":"5743"},{"n":"\u65a9\u5996\u884c","v":"6105"},{"n":"\u8fd9\u662f\u6211\u7684\u6218\u4e89","v":"1885"},{"n":"\u5e7d\u7075\u884c\u52a8\uff1a\u8352\u91ce","v":"2794"},{"n":"\u5c0f\u7f07\u5a1c\u7684\u5947\u5e7b\u4e4b\u5730","v":"7647"},{"n":"\u4ec1\u738b","v":"3277"},{"n":"\u523a\u5ba2\u4fe1\u6761","v":"1962"},{"n":"\u590d\u4ec7\u8005\u8054\u76df","v":"6121"},{"n":"\u65b9\u821f2","v":"7875"},{"n":"\u8f90\u5c0476","v":"4365"},{"n":"\u7ef4\u4eac\u4f20\u5947","v":"265"},{"n":"\u6f2b\u6f2b\u957f\u591c","v":"2303"}]}],
        "3":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5143\u68a6\u4e4b\u661f","v":"9521"},{"n":"\u738b\u8005\u8363\u8000","v":"2336"},{"n":"\u548c\u5e73\u7cbe\u82f1","v":"3203"},{"n":"\u82f1\u96c4\u8054\u76df\u624b\u6e38","v":"6203"},{"n":"\u91d1\u94f2\u94f2\u4e4b\u6218","v":"7185"},{"n":"CF\u624b\u6e38","v":"2413"},{"n":"\u5192\u9669\u5c9b\uff1a\u8054\u76df\u7684\u610f\u5fd7","v":"10139"},{"n":"\u4e09\u56fd\u6740","v":"1669"},{"n":"\u539f\u795e","v":"5489"},{"n":"\u68cb\u724c\u684c\u6e38","v":"100036"},{"n":"\u7efc\u5408\u624b\u6e38","v":"100029"},{"n":"\u65b0\u6e38\u5e7f\u573a","v":"100052"},{"n":"\u5d29\u574f\uff1a\u661f\u7a79\u94c1\u9053","v":"7349"},{"n":"\u706b\u5f71\u5fcd\u8005\u624b\u6e38","v":"2429"},{"n":"\u7b2c\u4e94\u4eba\u683c","v":"3115"},{"n":"\u95ee\u9053\u624b\u6e38","v":"2477"},{"n":"\u6697\u533a\u7a81\u56f4","v":"7209"},{"n":"QQ\u98de\u8f66\u624b\u6e38","v":"2928"},{"n":"\u7403\u7403\u5927\u4f5c\u6218","v":"2411"},{"n":"\u660e\u65e5\u4e4b\u540e","v":"3483"},{"n":"\u7687\u5ba4\u6218\u4e89","v":"2439"},{"n":"COD\u624b\u6e38","v":"4769"},{"n":"\u624b\u6e38\u4f11\u95f2","v":"100004"},{"n":"\u4e8c\u6b21\u5143\u624b\u6e38","v":"100091"},{"n":"\u6478\u4e86\u4e2a\u9c7c","v":"9283"},{"n":"MMORPG","v":"100273"},{"n":"\u52a8\u4f5c\u6e38\u620f","v":"100197"},{"n":"\u5e7b\u5854","v":"6437"},{"n":"\u5fcd\u8005\u5fc5\u987b\u6b7b3","v":"4041"},{"n":"\u864e\u7259\u9886\u4e3b\u4e89\u9738","v":"7529"},{"n":"\u9006\u6c34\u5bd2\u624b\u6e38","v":"7725"},{"n":"\u738b\u8005\u6a21\u62df\u6218","v":"5699"},{"n":"\u4e00\u8d77\u73a9","v":"6613"},{"n":"\u8363\u8000\u8fdc\u5f81","v":"9385"},{"n":"\u82f1\u96c4\u8054\u76df\u7535\u7ade\u7ecf\u7406","v":"7177"},{"n":"\u6218\u4e89\u51b2\u7a81","v":"7449"},{"n":"\u6b22\u4e50\u6597\u5730\u4e3b","v":"1749"},{"n":"\u6b22\u4e50\u9ebb\u5c06","v":"1751"},{"n":"\u72fc\u4eba\u6740\u624b\u6e38","v":"100049"},{"n":"\u6597\u7f57\u5927\u9646\uff1a\u9b42\u5e08\u5bf9\u51b3","v":"6745"},{"n":"\u767d\u8346\u56de\u5eca","v":"7505"},{"n":"\u65b0\u5929\u9f99\u516b\u90e8\u624b\u6e38","v":"6945"},{"n":"\u5929\u9f99\u516b\u90e8\u624b\u6e38","v":"2852"},{"n":"DNF\u624b\u6e38","v":"4921"},{"n":"\u5929\u5929\u72fc\u4eba","v":"2774"},{"n":"\u5bfb\u4ed9\u624b\u6e38","v":"2979"},{"n":"\u8ff7\u4f60\u4e16\u754c","v":"2683"},{"n":"SKY\u5149\u9047","v":"3719"},{"n":"\u5fa1\u9f99\u5728\u5929\u624b\u6e38","v":"2568"},{"n":"\u9b54\u517d\u5f27\u5149\u5927\u4f5c\u6218","v":"9455"},{"n":"\u51b3\u80dc\u5dc5\u5cf0","v":"7537"},{"n":"\u4e2d\u56fd\u8c61\u68cb","v":"1671"},{"n":"\u5929\u5929\u8c61\u68cb","v":"4997"},{"n":"\u4e09\u56fd\u5fd7\u6218\u7565\u7248","v":"5619"},{"n":"\u4e09\u56fd\u6218\u7eaa2","v":"6049"},{"n":"\u5947\u8ff9MU\uff1a\u89c9\u9192","v":"3116"},{"n":"\u8bdb\u4ed9\u624b\u6e38","v":"2647"},{"n":"\u5b8c\u7f8e\u4e16\u754c\u624b\u6e38","v":"4237"},{"n":"\u4ed9\u5883\u4f20\u8bf4RO","v":"2675"},{"n":"\u5984\u60f3\u5c71\u6d77","v":"6007"},{"n":"\u822a\u6d77\u738b\uff1a\u71c3\u70e7\u610f\u5fd7","v":"3943"},{"n":"\u8424\u706b\u7a81\u51fb","v":"6859"},{"n":"\u9634\u9633\u5e08","v":"2598"},{"n":"\u7387\u571f\u4e4b\u6ee8","v":"2691"},{"n":"\u90e8\u843d\u51b2\u7a81","v":"1797"},{"n":"\u6697\u9ed1\u7834\u574f\u795e\uff1a\u4e0d\u673d","v":"6385"},{"n":"\u82f1\u96c4\u6740","v":"2688"},{"n":"\u56f4\u68cb","v":"2694"},{"n":"\u4e91\u4e0a\u57ce\u4e4b\u6b4c","v":"5977"},{"n":"\u6307\u5c16\u56db\u5ddd\u9ebb\u5c06","v":"7215"},{"n":"\u5976\u5757","v":"2775"},{"n":"\u795e\u6b664\u624b\u6e38","v":"3135"},{"n":"\u4e09\u56fd\u6218\u7eaa","v":"6047"},{"n":"\u5929\u6daf\u660e\u6708\u5200\u624b\u6e38","v":"5115"},{"n":"\u9ad8\u80fd\u82f1\u96c4","v":"8359"},{"n":"JJ\u68cb\u724c","v":"3841"},{"n":"\u5251\u4fa0\u4e16\u754c\uff1a\u8d77\u6e90","v":"9655"},{"n":"\u521b\u9020\u4e0e\u9b54\u6cd5","v":"2931"},{"n":"\u5dc5\u5cf0\u6218\u8230","v":"2502"},{"n":"\u68a6\u5e7b\u65b0\u8bdb\u4ed9","v":"5975"},{"n":"\u72fc\u4eba\u6740","v":"2785"},{"n":"\u6b66\u4fa0\u4e42\u624b\u6e38","v":"4929"},{"n":"\u70ed\u8840\u6c5f\u6e56\u624b\u6e38","v":"2817"},{"n":"\u98ce\u4e91","v":"3061"},{"n":"\u65b0\u5251\u4fa0\u60c5\u7f18\u624b\u6e38","v":"6259"},{"n":"\u8dd1\u8dd1\u5361\u4e01\u8f66\u624b\u6e38","v":"2620"},{"n":"\u9003\u8dd1\u5427\uff01\u5c11\u5e74","v":"4137"},{"n":"\u63bc\u86cb","v":"6225"},{"n":"\u5d29\u574f3","v":"2639"},{"n":"\u6597\u7834\u82cd\u7a79\u624b\u6e38","v":"4337"},{"n":"\u72fc\u4eba\u6740\u5b98\u65b9","v":"3679"},{"n":"\u5854\u745e\u65af\u00b7\u4e16\u754c","v":"7915"},{"n":"\u5dc5\u5cf0\u6781\u901f","v":"6979"},{"n":"\u738b\u8005\u8363\u8000\u661f\u4e4b\u7834\u6653","v":"7927"},{"n":"FC \u8db3\u7403\u4e16\u754c","v":"3873"},{"n":"\u9b54\u529b\u5b9d\u8d1d","v":"2891"},{"n":"\u690d\u7269\u5927\u6218\u50f5\u5c38","v":"485"},{"n":"\u68a6\u5e7b\u8bdb\u4ed9\u624b\u6e38","v":"2672"},{"n":"\u6d77\u5c9b\u5947\u5175","v":"2624"},{"n":"\u9ece\u660e\u89c9\u9192\uff1a\u751f\u673a","v":"6131"},{"n":"\u5929\u5929\u9177\u8dd1","v":"1715"},{"n":"\u9e23\u6f6e","v":"8037"},{"n":"\u661f\u7403\uff1a\u91cd\u542f","v":"7681"},{"n":"\u6700\u5f3aNBA","v":"2988"},{"n":"\u65b0\u7b11\u50b2\u6c5f\u6e56","v":"5669"},{"n":"\u5b9d\u53ef\u68a6\u5927\u96c6\u7ed3","v":"7115"},{"n":"\u86cb\u4ed4\u6d3e\u5bf9","v":"6909"},{"n":"\u539f\u59cb\u5f81\u9014","v":"7713"},{"n":"\u5973\u795e\u5f02\u95fb\u5f55\uff1a\u591c\u5e55\u9b45\u5f71","v":"8093"},{"n":"\u5f02\u4fa0\u4f20\uff1a\u9053\u6d88\u9b54\u957f","v":"7619"},{"n":"\u51e1\u4eba\u4fee\u4ed9\u4f20\uff1a\u4eba\u754c\u7bc7","v":"8297"},{"n":"\u7cbe\u7075\u76db\u5178\uff1a\u9ece\u660e","v":"6123"},{"n":"\u8d85\u51e1\u5148\u950b","v":"6507"},{"n":"\u6676\u6838","v":"7279"},{"n":"\u6c38\u6052\u7eaa\u5143\uff1a\u6212","v":"2646"},{"n":"\u86c7\u86c7\u4e89\u9738","v":"2680"},{"n":"\u6b22\u4e50\u5347\u7ea7","v":"3925"},{"n":"\u591a\u591a\u81ea\u8d70\u68cb","v":"5133"},{"n":"JJ\u6597\u5730\u4e3b","v":"6271"},{"n":"\u5168\u6c11\u67aa\u62182","v":"3027"},{"n":"\u53e3\u888b\u5996\u602a","v":"2541"},{"n":"\u738b\u724c\u7ade\u901f","v":"6463"},{"n":"\u660e\u65e5\u65b9\u821f","v":"4925"},{"n":"\u66d9\u5149\u82f1\u96c4","v":"6169"},{"n":"\u6e38\u620f\u738b\uff1a\u51b3\u6597\u94fe\u63a5","v":"4451"},{"n":"\u4e00\u62f3\u8d85\u4eba\uff1a\u6700\u5f3a\u4e4b\u7537","v":"4629"},{"n":"\u822a\u6d77\u738b\u70ed\u8840\u822a\u7ebf","v":"6181"},{"n":"\u53e3\u888b\u89c9\u9192","v":"5953"},{"n":"\u77f3\u5668\u65f6\u4ee3\uff1a\u89c9\u9192","v":"9159"},{"n":"\u7c73\u52a0\u5c0f\u9547","v":"7269"},{"n":"\u5355\u673a\u624b\u6e38","v":"2777"},{"n":"\u5f81\u9014\u624b\u6e38","v":"2556"},{"n":"\u6469\u5c14\u5e84\u56ed","v":"5981"},{"n":"\u65b9\u821f\u624b\u6e38","v":"4035"},{"n":"\u4e00\u68a6\u6c5f\u6e56","v":"3082"},{"n":"\u91cd\u8fd4\u5e1d\u56fd","v":"6955"},{"n":"\u5168\u660e\u661f\u8857\u7403\u6d3e\u5bf9","v":"8401"},{"n":"\u864e\u7259\u5403\u9e21","v":"7465"},{"n":"\u519b\u68cb","v":"2561"},{"n":"\u771f\u4e09\u56fd\u65e0\u53cc\u9738","v":"6071"},{"n":"\u5f39\u5f39\u5802\u624b\u6e38","v":"2857"},{"n":"\u738b\u724c\u6218\u4e89\uff1a\u6587\u660e\u91cd\u542f","v":"5479"},{"n":"\u591a\u4e50\u68cb\u724c","v":"6209"},{"n":"\u54c8\u5229\u6ce2\u7279\uff1a\u9b54\u6cd5\u89c9\u9192","v":"5835"},{"n":"\u9999\u80a0\u6d3e\u5bf9","v":"3639"},{"n":"\u4e03\u65e5\u4e16\u754c","v":"9995"},{"n":"\u706b\u5f71\u5fcd\u8005\uff1a\u5fcd\u8005\u65b0\u4e16\u4ee3","v":"6307"},{"n":"\u65f6\u7a7a\u53ec\u5524","v":"2551"},{"n":"\u6c38\u52ab\u65e0\u95f4\u624b\u6e38","v":"7579"},{"n":"\u5c11\u5e74\u4e09\u56fd\u5fd72","v":"6125"},{"n":"\u795e\u96d5\u4fa0\u4fa32","v":"4209"},{"n":"\u9f99\u4e4b\u8c372\u624b\u6e38","v":"2736"},{"n":"\u9b42\u6597\u7f57\uff1a\u5f52\u6765","v":"2824"},{"n":"\u8363\u8000\u65b0\u4e09\u56fd","v":"6943"},{"n":"\u5251\u7f513\uff1a\u6307\u5c16\u6c5f\u6e56","v":"3885"},{"n":"\u94c3\u5170\u4e4b\u5251","v":"8723"},{"n":"\u795e\u5c06\u4e09\u56fd","v":"6621"},{"n":"\u8fdc\u514984","v":"9457"},{"n":"\u5f81\u90142\u624b\u6e38","v":"2811"},{"n":"\u6597\u6597\u5802","v":"7133"},{"n":"\u5192\u9669\u5c9b\uff1a\u67ab\u4e4b\u4f20\u8bf4","v":"8005"},{"n":"\u81ea\u7531\u5e7b\u60f3\u624b\u6e38","v":"4015"},{"n":"\u65b0\u6e38\u63a8\u8350","v":"3160"},{"n":"\u957f\u5b89\u5e7b\u60f3","v":"6727"},{"n":"\u62f3\u768798\u7ec8\u6781\u4e4b\u6218OL","v":"2687"},{"n":"\u5947\u8ff9\uff1a\u6700\u5f3a\u8005","v":"3215"},{"n":"\u6d41\u661f\u7fa4\u4fa0\u4f20","v":"3927"},{"n":"\u706b\u70ac\u4e4b\u5149\uff1a\u65e0\u9650","v":"6399"},{"n":"\u9e3f\u56fe\u4e4b\u4e0b","v":"6027"},{"n":"\u7edd\u4e16\u4ed9\u738b","v":"6619"},{"n":"\u4e09\u56fd\u5fd7\u6218\u68cb\u7248","v":"7937"},{"n":"\u5e7b\u4e16\u4e5d\u6b4c","v":"7199"},{"n":"\u5c18\u767d\u7981\u533a","v":"7297"},{"n":"\u5408\u91d1\u5f39\u5934\uff1a\u89c9\u9192","v":"6931"},{"n":"\u65b0\u795e\u9b54\u5927\u9646","v":"5939"},{"n":"\u5251\u4fa0\u60c5\u7f182\u5251\u6b4c\u884c","v":"4805"},{"n":"\u9752\u4e91\u8bc02","v":"6009"},{"n":"\u51b3\u6218\u5e73\u5b89\u4eac","v":"3064"},{"n":"\u5c0f\u82b1\u4ed9","v":"7923"},{"n":"\u8b66\u532a\u6740","v":"7191"},{"n":"\u672a\u6765\u4e4b\u5f79","v":"6831"},{"n":"\u62c9\u8f70\u897f\u6e38","v":"9543"},{"n":"\u5927\u8bdd\u897f\u6e38\u624b\u6e38","v":"2626"},{"n":"\u5929\u5929\u5403\u9e21\u624b\u673a\u7248","v":"4341"},{"n":"\u8d2a\u5403\u86c7\u5927\u4f5c\u6218","v":"2584"},{"n":"\u5029\u5973\u5e7d\u9b42\u624b\u6e38","v":"2503"},{"n":"\u5251\u7075\uff1a\u9769\u547d","v":"4545"},{"n":"\u6211\u7684\u8d77\u6e90","v":"5365"},{"n":"\u5251\u4fa0\u60c5\u7f18\u624b\u6e38","v":"2621"},{"n":"\u6597\u7f57\u5927\u9646-\u6597\u795e\u518d\u4e34","v":"6631"},{"n":"\u8700\u5c71\u6218\u7eaa\u4e4b\u5251\u4fa0\u4f20\u5947","v":"2654"},{"n":"\u82f1\u9b42\u4e4b\u5203\u53e3\u888b\u7248","v":"2760"},{"n":"\u8352\u91ce\u4e71\u6597","v":"4613"},{"n":"\u62f3\u7687\u547d\u8fd0","v":"3379"}]}]
    },
    searchUrl:'https://search.cdn.huya.com/?m=Search&do=getSearchContent&q=**&uid=0&v=4&typ=-5&livestate=0&rows=40&start=0',
    searchable:2,
    quickSearch:0,
    headers:{
        'User-Agent':'MOBILE_UA'
    },
    timeout:5000,
    limit:8,
    play_parse:true,
    lazy:'',
    lazy:`js:
        if (/m\\.huya/.test(input)) {
            rule.sniffer = 0
        }
    `,
    推荐:`js:
        let d = [];
        let jo = JSON.parse(request(input)).data.datas;
        jo.forEach(it => {
                d.push({
                    url: it.profileRoom,
                    title: it.introduction,
                    img: it.screenshot,
                    desc: '\u1f441' + it.totalCount + '  \u1f199' + it.nick,
                })
        });
        setResult(d);
    `,
    一级:`js:
        let d = [];
        let jo = JSON.parse(request(input)).data.datas;
        jo.forEach(it => {
                d.push({
                    url: it.profileRoom,
                    title: it.introduction,
                    img: it.screenshot,
                    desc: '\u1f441' + it.totalCount + '  \u1f199' + it.nick,
                })
        });
        setResult(d);
    `,
    // 二级:'*',
    二级: `js:
        try {
            if (typeof play_url === "undefined") {
                var play_url = ""
            }
            var jo = JSON.parse(request(input)).data;
            VOD = {
                vod_id: jo.roomId,
                vod_name: jo.roomName,
                vod_pic: jo.roomPic,
                type_name: "\u864e\u7259." + jo.categoryName,
                vod_director: '\u1f199 ' + jo.ownerName,
                vod_content: "\u1f3f7\u5206\u533a\uff1a\u864e\u7259" + "\u00b7" + jo.categoryName + " \u1f3f7UP\u4e3b\uff1a" + jo.ownerName + " \u1f3f7\u4eba\u6c14\uff1a" + jo.online + (jo.isLive === 1 ? " \u1f3f7\u72b6\u6001\uff1a\u6b63\u5728\u76f4\u64ad" : "\u72b6\u6001\uff1a\u672a\u5f00\u64ad")
            };
            let episodes = JSON.parse(request("http://live.yj1211.work/api/live/getRealUrlMultiSource?platform=" + jo.platForm + "&roomId=" + jo.roomId)).data; //多线路
            if (Object.keys(episodes).length !== 0) {
                let playFrom = [];
                let playList = [];
                let kplayList = [];
                Object.keys(episodes).forEach(function(key) {
                    playFrom.append(key);
                    kplayList = episodes[key].map(function(it) {
                        let title = it.qualityName;
                        let playUrl = it.playUrl
                        return title + "$" + play_url + urlencode(playUrl)
                    }).join("#")
                    playList.append(kplayList);
                });
                let vod_play_from = playFrom.join("$$$");
                let vod_play_url = playList.join("$$$");
                VOD["vod_play_from"] = vod_play_from;
                VOD["vod_play_url"] = vod_play_url;
            } else {
                var d = [];
                episodes = JSON.parse(request("http://live.yj1211.work/api/live/getRealUrl?platform=" + jo.platForm + "&roomId=" + jo.roomId)).data; //单线路
                var name = {
                    "OD": "\u539f\u753b",
                    "FD": "\u6d41\u7545",
                    "LD": "\u6807\u6e05",
                    "SD": "\u9ad8\u6e05",
                    "HD": "\u8d85\u6e05",
                    "2K": "2K",
                    "4K": "4K",
                    "FHD": "\u5168\u9ad8\u6e05",
                    "XLD": "\u6781\u901f",
                    "SQ": "\u666e\u901a\u97f3\u8d28",
                    "HQ": "\u9ad8\u97f3\u8d28"
                };
                Object.keys(episodes).forEach(function(key) {
                    if (!/ayyuid|to/.test(key)) {
                        d.push({
                            title: name[key],
                            url: episodes[key]
                        })
                    }
                });
                d.push(
                    {
                        title: "\u864e\u7259\u89e3\u6790",
                        url: "http://cfss.cc/cdn/hy/" + jo.roomId + ".flv"
                    },
                    {
                        title: "\u89e3\u67901",
                        url: "http://epg.112114.xyz/huya/" + jo.roomId
                    },
                    {
                        title: "\u89e3\u67902",
                        url: "https://www.aois.eu.org/live/huya/" + jo.roomId
                    },
                    {
                        title: "\u89e3\u67903",
                        url: "https://www.goodiptv.club/huya/" + jo.roomId
                    },
                    // {
                    //     title: "\u89e3\u67904",
                    //     url: "http://maomao.kandiantv.cn/huya1.php?id=" + jo.roomId
                    // },
                    {
                        title: "\u89e3\u67905",
                        url: "http://43.138.170.29:35455/huya/" + jo.roomId
                    },
                    {
                        title: "\u89e3\u67906",
                        url: "http://8.210.232.168/php/huya.php?id=" + jo.roomId
                    },
                    {
                        title: "\u539f\u5740\u55c5\u63a2",
                        url: "https://m.huya.com/" + jo.roomId
                    },
                );
                VOD["vod_play_from"] = "\u64ad\u653e\u6e90";
                VOD["vod_play_url"] = d.map(function(it) {
                    return it.title + "$" + it.url
                }).join("#");
                setResult(d);
            }
        } catch (e) {
            log("\u83b7\u53d6\u4e8c\u7ea7\u8be6\u60c5\u9875\u53d1\u751f\u9519\u8bef:" + e.message);
        }
    `,
    // 搜索:'json:response.3.docs;game_roomName;game_screenshot;game_nick;room_id',
    搜索: `js:
        var d = [];
        let jo = JSON.parse(request(input)).response[3].docs;
        jo.forEach(it => {
            d.push({
                url: it.room_id,
                title: it.game_roomName,
                img: it.game_screenshot,
                desc: '\u1f441' + it.game_total_count + '  \u1f199' + it.game_nick,
            })
        });
        setResult(d);
    `,

    //是否启用辅助嗅探: 1,0
    sniffer:1,
    // 辅助嗅探规则js写法
    isVideo: `js:
        log(input);
        if(/\\/huya/.test(input)) {
            input = true
        } else if(/\\.flv?|\\.m3u8?|\\.mp4?/.test(input)){
            input = true
        }else{
            input = false
        }
    `,
}