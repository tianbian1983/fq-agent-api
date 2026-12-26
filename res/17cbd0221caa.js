// 地址发布页 https://www.czzy.site
// 地址发布页 https://cz01.vip
var rule = {
    title: '\u5382\u957f\u8d44\u6e90',
    host: 'https://www.czzy88.com',
    // host:'https://www.czzy.site',
    // host:'https://cz01.vip',
    // hostJs:'print(HOST);let html=request(HOST,{headers:{"User-Agent":PC_UA}});HOST = html.match(/\u63a8\u8350\u8bbf\u95ee<a href="(.*)"/)[1];print("\u5382\u957f\u8df3\u8f6c\u5730\u5740 =====> " + HOST)',
    url: '/fyclassfyfilter',
    filterable: 1,//是否启用分类筛选,
    filter_url: '{{fl.cateId}}{{fl.class}}{{fl.area}}/page/fypage',
    filter: {
        "movie_bt":[
            {"key":"area","name":"\u5206\u7c7b","value":[{"v":"","n":"\u5168\u90e8"},{"v":"/movie_bt_series/zhanchangtuijian","n":"\u7ad9\u957f\u63a8\u8350"},{"v":"/movie_bt_series/dyy","n":"\u7535\u5f71"},{"v":"/movie_bt_series/dianshiju","n":"\u7535\u89c6\u5267"},{"v":"/movie_bt_series/dohua","n":"\u52a8\u753b"},{"v":"/movie_bt_series/guochanju","n":"\u56fd\u4ea7\u5267"},{"v":"/movie_bt_series/mj","n":"\u7f8e\u5267"},{"v":"/movie_bt_series/rj","n":"\u65e5\u5267"},{"v":"/movie_bt_series/hj","n":"\u97e9\u5267"},{"v":"/movie_bt_series/hwj","n":"\u6d77\u5916\u5267\uff08\u5176\u4ed6\uff09"},{"v":"/movie_bt_series/huayudianying","n":"\u534e\u8bed\u7535\u5f71"},{"v":"/movie_bt_series/meiguodianying","n":"\u6b27\u7f8e\u7535\u5f71"},{"v":"/movie_bt_series/ribendianying","n":"\u65e5\u672c\u7535\u5f71"},{"v":"/movie_bt_series/hanguodianying","n":"\u97e9\u56fd\u7535\u5f71"},{"v":"/movie_bt_series/yingguodianying","n":"\u82f1\u56fd\u7535\u5f71"},{"v":"/movie_bt_series/faguodianying","n":"\u6cd5\u56fd\u7535\u5f71"},{"v":"/movie_bt_series/yindudianying","n":"\u5370\u5ea6\u7535\u5f71"},{"v":"/movie_bt_series/eluosidianying","n":"\u4fc4\u7f57\u65af\u7535\u5f71"},{"v":"/movie_bt_series/jianadadianying","n":"\u52a0\u62ff\u5927\u7535\u5f71"},{"v":"/movie_bt_series/huiyuanzhuanqu","n":"\u4f1a\u5458\u4e13\u533a"}]},
            {"key":"class","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u4f20\u8bb0","v":"/movie_bt_tags/chuanji"},{"n":"\u513f\u7ae5","v":"/movie_bt_tags/etet"},{"n":"\u5192\u9669","v":"/movie_bt_tags/maoxian"},{"n":"\u5267\u60c5","v":"/movie_bt_tags/juqing"},{"n":"\u52a8\u4f5c","v":"/movie_bt_tags/dozuo"},{"n":"\u52a8\u6f2b","v":"/movie_bt_tags/doman"},{"n":"\u52a8\u753b","v":"/movie_bt_tags/dhh"},{"n":"\u5386\u53f2","v":"/movie_bt_tags/lishi"},{"n":"\u53e4\u88c5","v":"/movie_bt_tags/guzhuang"},{"n":"\u540c\u6027","v":"/movie_bt_tags/tongxing"},{"n":"\u559c\u5267","v":"/movie_bt_tags/xiju"},{"n":"\u5947\u5e7b","v":"/movie_bt_tags/qihuan"},{"n":"\u5bb6\u5ead","v":"/movie_bt_tags/jiating"},{"n":"\u6050\u6016","v":"/movie_bt_tags/kubu"},{"n":"\u60ac\u7591","v":"/movie_bt_tags/xuanyi"},{"n":"\u60c5\u8272","v":"/movie_bt_tags/qingse"},{"n":"\u60ca\u609a","v":"/movie_bt_tags/kingsong"},{"n":"\u6218\u4e89","v":"/movie_bt_tags/zhanzhen"},{"n":"\u6b4c\u821e","v":"/movie_bt_tags/gw"},{"n":"\u6b66\u4fa0","v":"/movie_bt_tags/wuxia"},{"n":"\u707e\u96be","v":"/movie_bt_tags/zainan"},{"n":"\u7231\u60c5","v":"/movie_bt_tags/aiqing"},{"n":"\u72af\u7f6a","v":"/movie_bt_tags/fanzui"},{"n":"\u77ed\u7247","v":"/movie_bt_tags/dp"},{"n":"\u79d1\u5e7b","v":"/movie_bt_tags/kh"},{"n":"\u7eaa\u5f55\u7247","v":"/movie_bt_tags/jlpp"},{"n":"\u897f\u90e8","v":"/movie_bt_tags/xb"},{"n":"\u8fd0\u52a8","v":"/movie_bt_tags/yd"},{"n":"\u97f3\u4e50","v":"/movie_bt_tags/yy"}]}
        ]
    },
    searchUrl: '/page/fypage?s=**',
    searchable: 2,
    filterable: 0,
    headers: {
        'User-Agent': 'MOBILE_UA',
        'Cookie': 'esc_search_captcha=1'
    },
    class_name: '\u5168\u90e8&\u8c46\u74e3\u7535\u5f71Top250&\u9ad8\u5206\u5f71\u89c6&\u6700\u65b0\u7535\u5f71&\u70ed\u6620\u4e2d&\u7ad9\u957f\u63a8\u8350&\u7535\u5f71&\u7535\u89c6\u5267&\u52a8\u753b&\u56fd\u4ea7\u5267&\u65e5\u5267&\u97e9\u5267&\u7f8e\u5267&\u6d77\u5916\u5267&\u4fc4\u7f57\u65af\u7535\u5f71&\u52a0\u62ff\u5927\u7535\u5f71&\u534e\u8bed\u7535\u5f71&\u5370\u5ea6\u7535\u5f71&\u65e5\u672c\u7535\u5f71&\u6b27\u7f8e\u7535\u5f71&\u6cd5\u56fd\u7535\u5f71&\u82f1\u56fd\u7535\u5f71&\u97e9\u56fd\u7535\u5f71&\u7eaa\u5f55\u7247',
    class_url: 'movie_bt&dbtop250&gaofenyingshi&zuixindianying&reyingzhong&/movie_bt_series/zhanchangtuijian&/movie_bt_series/dyy&/movie_bt_series/dianshiju&/movie_bt_series/dohua&/movie_bt_series/guochanju&/movie_bt_series/rj&/movie_bt_series/hj&/movie_bt_series/mj&/movie_bt_series/hwj&/movie_bt_series/eluosidianying&/movie_bt_series/jianadadianying&/movie_bt_series/huayudianying&/movie_bt_series/yindudianying&/movie_bt_series/ribendianying&/movie_bt_series/meiguodianying&/movie_bt_series/faguodianying&/movie_bt_series/yingguodianying&/movie_bt_series/hanguodianying&movie_bt//movie_bt_tags/jlpp',
    play_parse: true,

    // lazy代码:源于海阔香雅情大佬 / 小程序：香情影视 https://pastebin.com/L4tHdvFn
    lazy: `js:
        pdfh = jsp.pdfh;
        var html = request(input);
        var ohtml = pdfh(html, '.videoplay&&Html');
        var url = pdfh(ohtml, "body&&iframe&&src");
        if (/Cloud/.test(url)) {
            var ifrwy = request(url);
            let code = ifrwy.match(/var url = '(.*?)'/)[1].split('').reverse().join('');
            let temp = '';
            for (let i = 0x0; i < code.length; i = i + 0x2) {
                temp += String.fromCharCode(parseInt(code[i] + code[i + 0x1], 0x10))
            }
            input = {
                jx: 0,
                url: temp.substring(0x0, (temp.length - 0x7) / 0x2) + temp.substring((temp.length - 0x7) / 0x2 + 0x7),
                parse: 0
            }
        } else if (/decrypted/.test(ohtml)) {
            var phtml = pdfh(ohtml, "body&&script:not([src])&&Html");
            eval(getCryptoJS());
            var scrpt = phtml.match(/var.*?\\)\\);/g)[0];
            var data = [];
            eval(scrpt.replace(/md5/g, 'CryptoJS').replace('eval', 'data = '));
            input = {
                jx: 0,
                url: data.match(/url:.*?[\\'\\"](.*?)[\\'\\"]/)[1],
                parse: 0
            }
        } else {
            input
        }
	`,
    \u63a8\u8350: '.bt_img;ul&&li;*;*;*;*',
    double: true,
    \u4e00\u7ea7: '.bt_img&&ul&&li;h3.dytit&&Text;img.lazy&&data-original;.jidi&&Text;a&&href',
    \u4e8c\u7ea7: {
        "title": "h1&&Text;.moviedteail_list li&&a&&Text",
        "img": "div.dyimg img&&src",
        "desc": ".moviedteail_list li:eq(3) a&&Text;.moviedteail_list li:eq(2) a&&Text;.moviedteail_list li:eq(1) a&&Text;.moviedteail_list li:eq(7)&&Text;.moviedteail_list li:eq(5)&&Text",
        "content": ".yp_context&&Text",
        "tabs": ".mi_paly_box span",
        "lists": ".paly_list_btn:eq(#id) a"
    },
    \u641c\u7d22: '.search_list&&ul&&li;*;*;*;*',
    // \u9884\u5904\u7406:'rule_fetch_params.headers.Cookie="68148872828e9f4d64e7a296f6c6b6d7=5429da9a54375db451f7f9e4f16ce0ea;esc_search_captcha=1";let new_host="https://czspp.com";let new_html=request(new_host);if(/\u6b63\u5728\u8fdb\u884c\u4eba\u673a\u8bc6\u522b/.test(new_html)){let new_src=pd(new_html,"script&&src",new_host);log(new_src);let hhtml=request(new_src,{withHeaders:true});let json=JSON.parse(hhtml);let html=json.body;let key=html.match(new RegExp(\'var key="(.*?)"\'))[1];let avalue=html.match(new RegExp(\'value="(.*?)"\'))[1];let c="";for(let i=0;i<avalue.length;i++){let a=avalue[i];let b=a.charCodeAt();c+=b}let value=md5(c);log(value);let yz_url="https://czspp.com/a20be899_96a6_40b2_88ba_32f1f75f1552_yanzheng_ip.php?type=96c4e20a0e951f471d32dae103e83881&key="+key+"&value="+value;log(yz_url);hhtml=request(yz_url,{withHeaders:true});json=JSON.parse(hhtml);let setCk=Object.keys(json).find(it=>it.toLowerCase()==="set-cookie");let cookie=setCk?json[setCk].split(";")[0]:"";log("cookie:"+cookie);rule_fetch_params.headers.Cookie=cookie;setItem(RULE_CK,cookie)}',
}
