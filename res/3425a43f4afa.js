var rule = {
    title:'\u8bc4\u4e66\u968f\u8eab\u542c',
    host:'https://www.psmp3.com',
    // url:'/fyclass/fypage.html',
    url:'/fyfilter/fypage.html',
    filterable:1,//是否启用分类筛选,
    filter_url:'{{fl.cateId}}',
    filter:{
        "ykc":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"ykc"},{"n":"\u8881\u9614\u6210\u4e09\u56fd\u6f14\u4e49","v":"ykc-sgyy"},{"n":"\u8881\u9614\u6210\u6c34\u6cca\u6881\u5c71","v":"ykc-sbls"},{"n":"\u8881\u9614\u6210\u5c01\u795e\u6f14\u4e49","v":"ykc-fsyy"},{"n":"\u8881\u9614\u6210\u859b\u521a\u53cd\u5510","v":"ykc-xgft"},{"n":"\u8881\u9614\u6210\u6797\u6d77\u96ea\u539f","v":"ykc-lhxy"},{"n":"\u8881\u9614\u6210\u695a\u6c49\u76f8\u4e89","v":"ykc-chxz"},{"n":"\u8881\u9614\u6210\u5f6d\u516c\u6848","v":"ykc-pga"},{"n":"\u8881\u9614\u6210\u70c8\u706b\u91d1\u521a","v":"ykc-lhjg"},{"n":"\u8881\u9614\u6210\u91d1\u94b1\u9556","v":"ykc-jqb"},{"n":"\u8881\u9614\u6210\u4e09\u6c14\u5468\u745c","v":"ykc-sqzy"},{"n":"\u8881\u9614\u6210\u7fa4\u82f1\u4f1a","v":"ykc-qyh"},{"n":"\u8881\u9614\u6210\u957f\u5742\u96c4\u98ce","v":"ykc-cbxf"},{"n":"\u8881\u9614\u6210\u5e73\u539f\u67aa\u58f0","v":"ykc-pyqs"},{"n":"\u8881\u9614\u6210\u66b4\u98ce\u9aa4\u96e8","v":"ykc-bfzy"},{"n":"\u91ce\u706b\u6625\u98ce\u6597\u53e4\u57ce","v":"ykc-yhcfdgc"}]}],
        "stf":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"stf"},{"n":"\u5355\u7530\u82b3\u968b\u5510\u6f14\u4e49","v":"stf-styy"},{"n":"\u5355\u7530\u82b3\u4e71\u4e16\u67ad\u96c4","v":"stf-lsxx"},{"n":"\u5355\u7530\u82b3\u767d\u7709\u5927\u4fa0","v":"stf-bmdx"},{"n":"\u5355\u7530\u82b3\u7ae5\u6797\u4f20","v":"stf-tlz"},{"n":"\u5355\u7530\u82b3\u6c34\u6d52\u4f20","v":"stf-shz"},{"n":"\u5355\u7530\u82b3\u4e09\u4fa0\u4e94\u4e49","v":"stf-sxwy"},{"n":"\u5355\u7530\u82b3\u4e09\u4fa0\u5251","v":"stf-sxj"},{"n":"\u5355\u7530\u82b3\u5927\u660e\u6f14\u4e49","v":"stf-dmyy"},{"n":"\u5355\u7530\u82b3\u9f99\u864e\u98ce\u4e91\u4f1a","v":"stf-lhfyh"},{"n":"\u5355\u7530\u82b3\u4e09\u56fd\u6f14\u4e49","v":"stf-sgyy"},{"n":"\u5355\u7530\u82b3\u859b\u5bb6\u5c06","v":"stf-xjj"},{"n":"\u5355\u7530\u82b3\u6e05\u5b98\u518c","v":"stf-qgc"},{"n":"\u5355\u7530\u82b3\u5c0f\u4e94\u4e49","v":"stf-xwy"},{"n":"\u5355\u7530\u82b3\u94c1\u6247\u602a\u4fa0","v":"stf-tsgx"},{"n":"\u5355\u7530\u82b3\u695a\u6c49\u4e89\u96c4","v":"stf-chzx"}]}],
        "tly":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"tly"},{"n":"\u7530\u8fde\u5143\u6c34\u6d52\u4f20","v":"tly-shz"},{"n":"\u7530\u8fde\u5143\u6768\u5bb6\u5c06","v":"tly-yjj"},{"n":"\u7530\u8fde\u5143\u968b\u5510\u6f14\u4e49","v":"tly-styy"},{"n":"\u7530\u8fde\u5143\u4e09\u4fa0\u4e94\u4e49","v":"tly-sxwy"},{"n":"\u7530\u8fde\u5143\u5218\u79c0\u4f20","v":"tly-lxz"},{"n":"\u7530\u8fde\u5143\u5c0f\u516b\u4e49","v":"tly-xby"},{"n":"\u7530\u8fde\u5143\u5305\u516c\u6848","v":"tly-bga"},{"n":"\u7530\u8fde\u5143\u5927\u8bdd\u6210\u8bed","v":"tly-dhcy"},{"n":"\u7530\u8fde\u5143\u53cc\u9556\u8bb0","v":"tly-sbj"},{"n":"\u7530\u8fde\u5143\u6d77\u9752\u5929","v":"tly-hqt"},{"n":"\u7530\u8fde\u5143\u8fbd\u6c88\u6218\u5f79","v":"tly-lszy"},{"n":"\u7530\u8fde\u5143\u8840\u6e85\u6d25\u95e8","v":"tly-xjjm"},{"n":"\u7530\u8fde\u5143\u955c\u82b1\u7f18","v":"tly-jhy"},{"n":"\u7530\u8fde\u5143\u5b59\u5e9e\u6597\u667a","v":"tly-spdz"},{"n":"\u7530\u8fde\u5143\u5b59\u8191\u4e0e\u5e9e\u6d93","v":"tly-sbypj"}]}],
        "llf":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"llf"},{"n":"\u5218\u5170\u82b3\u5cb3\u98de\u4f20","v":"llf-yfz"},{"n":"\u5218\u5170\u82b3\u6768\u5bb6\u5c06\u5168\u4f20","v":"llf-yjjqz"},{"n":"\u5218\u5170\u82b3\u547c\u5bb6\u5c06","v":"llf-hjj"},{"n":"\u5218\u5170\u82b3\u8d75\u5321\u80e4\u6f14\u4e49","v":"llf-zkyyy"},{"n":"\u5218\u5170\u82b3\u6731\u5143\u748b\u6f14\u4e49","v":"llf-zyzyy"},{"n":"\u5218\u5170\u82b3\u7ea2\u697c\u68a6","v":"llf-hlm"},{"n":"\u5218\u5170\u82b3\u4e94\u51e4\u671d\u9633\u5200","v":"llf-wfcyd"},{"n":"\u5218\u5170\u82b3\u65b0\u5cb3\u98de\u4f20","v":"llf-xyfz"},{"n":"\u5218\u5170\u82b3\u6768\u5bb6\u5c06","v":"llf-yjj"},{"n":"\u5218\u5170\u82b3\u897f\u5510\u6f14\u4e49","v":"llf-xtyy"},{"n":"\u5218\u5170\u82b3\u6a0a\u68a8\u82b1","v":"llf-flh"},{"n":"\u5218\u5170\u82b3\u5927\u5510\u4fa0\u5973","v":"llf-dtxn"},{"n":"\u5218\u5170\u82b3\u9ed1\u864e\u4f20","v":"llf-hhz"},{"n":"\u5218\u5170\u82b3\u6d2a\u6b66\u5927\u5e1d","v":"llf-hwdd"},{"n":"\u5218\u5170\u82b3\u5951\u4e39\u8427\u592a\u540e","v":"llf-qdxth"}]}],
        "llr":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"llr"},{"n":"\u8fde\u4e3d\u5982\u4e1c\u6c49\u6f14\u4e49","v":"llr-dhyy"},{"n":"\u8fde\u4e3d\u5982\u5927\u968b\u5510","v":"llr-dst"},{"n":"\u8fde\u4e3d\u5982\u4e09\u56fd\u6f14\u4e49","v":"llr-sgyy"},{"n":"\u8fde\u4e3d\u5982\u96cd\u6b63\u5251\u4fa0\u56fe","v":"llr-yzjxt"},{"n":"\u8fde\u4e3d\u5982\u7ea2\u697c\u68a6","v":"llr-hlm"},{"n":"\u8fde\u4e3d\u5982\u9f99\u56fe\u516c\u6848","v":"llr-ltga"},{"n":"\u8fde\u4e3d\u5982\u9e7f\u9f0e\u8bb0","v":"llr-ldj"},{"n":"\u8fde\u4e3d\u5982\u5218\u516c\u6848","v":"llr-lga"},{"n":"\u8fde\u4e3d\u5982\u5eb7\u7199\u79c1\u8bbf","v":"llr-kxsf"},{"n":"\u8fde\u4e3d\u5982\u4e1c\u5468\u5217\u56fd","v":"llr-dzlg"},{"n":"\u8fde\u4e3d\u5982\u5341\u4e8c\u5973\u4fa0","v":"llr-senx"},{"n":"\u8fde\u4e3d\u5982\u667a\u5723\u4e1c\u65b9\u6714","v":"llr-zsdfs"},{"n":"\u8fde\u4e3d\u5982\u4fa0\u4e49\u82f1\u96c4\u4f20","v":"llr-xyyxz"},{"n":"\u8fde\u4e3d\u5982\u84ec\u83b1\u5251\u4fa0","v":"llr-pljx"},{"n":"\u8fde\u4e3d\u5982\u5eb7\u7199\u5927\u5e1d","v":"llr-kxdd"}]}],
        "zsz":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"zsz"},{"n":"\u5f20\u5c11\u4f50\u5927\u660e\u5251\u4fa0","v":"zsz-dmjx"},{"n":"\u5f20\u5c11\u4f50\u96cd\u6b63\u5251\u4fa0\u56fe","v":"zsz-yzjxt"},{"n":"\u5f20\u5c11\u4f50\u5929\u9f99\u516b\u90e8","v":"zsz-tlbb"},{"n":"\u5f20\u5c11\u4f50\u6606\u4ed1\u5251\u4fa0","v":"zsz-kljx"},{"n":"\u5f20\u5c11\u4f50\u591a\u60c5\u5251\u5ba2\u65e0\u60c5\u5251","v":"zsz-dqjkwqj"},{"n":"\u5f20\u5c11\u4f50\u7b11\u50b2\u6c5f\u6e56","v":"zsz-xajh"},{"n":"\u5f20\u5c11\u4f50\u5c04\u96d5\u82f1\u96c4\u4f20","v":"zsz-sdyxz"},{"n":"\u5f20\u5c11\u4f50\u501a\u5929\u5c60\u9f99\u8bb0","v":"zsz-yttlj"},{"n":"\u5f20\u5c11\u4f50\u795e\u96d5\u4fa0\u4fa3","v":"zsz-sdxl"},{"n":"\u5f20\u5c11\u4f50\u949f\u51cc\u4f20","v":"zsz-zlz"},{"n":"\u5f20\u5c11\u4f50\u660e\u53f2\u5947\u4fa0","v":"zsz-msqx"},{"n":"\u5f20\u5c11\u4f50\u4e2d\u56fd\u8840\u6848","v":"zsz-zgxa"},{"n":"\u5f20\u5c11\u4f50\u795e\u5251\u60ca\u5929\u523a\u96cd\u6b63","v":"zsz-sjjtcyz"},{"n":"\u5f20\u5c11\u4f50\u8c6a\u6c14\u60ca\u5929","v":"zsz-hqjt"},{"n":"\u5f20\u5c11\u4f50\u4e71\u4e16\u6069\u4ec7","v":"zsz-lsec"}]}],
        "tzy":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"tzy"},{"n":"\u7530\u6218\u4e49\u674e\u81ea\u6210","v":"tzy-lzc"},{"n":"\u7530\u6218\u4e49\u79d8\u5bc6\u5217\u8f66","v":"tzy-mmlc"},{"n":"\u7530\u6218\u4e49\u6c11\u56fd\u98ce\u4e91","v":"tzy-mgfy"},{"n":"\u7530\u6218\u4e49\u5915\u7167\u7d2b\u7981\u57ce","v":"tzy-xzzjc"},{"n":"\u7530\u6218\u4e49\u98ce\u96e8\u5173\u5c71","v":"tzy-fygs"},{"n":"\u7530\u6218\u4e49\u804a\u658b\u5fd7\u5f02","v":"tzy-lzzy"},{"n":"\u7530\u6218\u4e49\u4fa0\u4e49\u8c6a\u6770","v":"tzy-xyhj"},{"n":"\u98ce\u4e91\u4eba\u7269\u848b\u4ecb\u77f3","v":"tzy-fyrwjjs"},{"n":"\u7530\u6218\u4e49\u7edd\u5bc6\u884c\u52a8","v":"tzy-jmxd"},{"n":"\u7530\u6218\u4e49\u71d5\u5b50\u674e\u4e09\u4f20\u5947","v":"tzy-yzlscq"},{"n":"\u7530\u6218\u4e49\u4e2d\u56fd\u53e4\u4ee3\u5947\u6848","v":"tzy-zggdqa"},{"n":"\u7530\u6218\u4e49\u706b\u725b\u9635","v":"tzy-hnz"},{"n":"\u7530\u6218\u4e49\u53bf\u59d4\u4e66\u8bb0","v":"tzy-xwsj"},{"n":"\u7530\u6218\u4e49\u6467\u6bc1\u795e\u98ce\u53f7","v":"tzy-chsfh"},{"n":"\u7530\u6218\u4e49\u4ec7\u5927\u5a18","v":"tzy-cdn"}]}]
    },
    filter_def:{
        ykc:{cateId:'ykc'},
        stf:{cateId:'stf'},
        tly:{cateId:'tly'},
        llf:{cateId:'llf'},
        llr:{cateId:'llr'},
        zsz:{cateId:'zsz'},
        tzy:{cateId:'tzy'}
    },
    searchUrl:'/so/**_fypage.html',
    searchable:2,
    quickSearch:0,
    headers:{
        'User-Agent':'MOBILE_UA'
    },
    timeout:5000,
    class_parse: '.list-navi&&li:gt(1);a&&Text;a&&href;/(\\w+).html',
    play_parse:true,
    lazy:'js:input={jx:0,url:input,parse:0}',
    limit:6,
    推荐:'*',
    一级:'#post_list_box&&li;h2&&Text;img&&src;.f_r&&span:eq(3)&&Text;a&&href',
    二级:{
        title:'h1&&Text;.view&&Text',
        img:'img&&src',
        desc:'.view&&Text;;;.lmname&&Text;.author&&Text',
        content:'.jAsrPyf4&&p:eq(1)&&Text',
        // tabs:'js:TABS=["\u8bc4\u4e66\u968f\u8eab\u542c"]',
        lists:'js:var VideoListJson;VideoListJson=eval(html.split("audio: ")[1].split("}\)")[0]);let list1=[];VideoListJson.forEach(function(it){list1.push(it.name.strip()+"$https:"+it.url)});LISTS=[list1];',
    },
    搜索: '*',
}