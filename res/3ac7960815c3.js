// 搜寻验证
var rule = {
    title:'\u77ed\u89c6\u9891',
    host:'http://www.sharenice.net',
    url:'/fyclass?page=fypage',
    //searchUrl:'/video/search?search_key=**',
    searchable:0,
    quickSearch:0,
    headers:{
        'User-Agent':'PC_UA'
    },
    timeout:5000,
    // class_name:'\u6296\u97f3&\u5feb\u624b&\u5fae\u89c6&\u706b\u5c71&\u573a\u5e93&\u4f53\u80b2&\u7f8e\u62cd&\u79d2\u62cd&\u5168\u6c11&\u68a8&\u597d\u5154&\u7f8e\u5973&\u6b63\u80fd\u91cf&\u641e\u7b11&\u793e\u4f1a&\u6e38\u620f&\u5a31\u4e50&\u65c5\u6e38&\u840c\u7cfb&\u751f\u6d3b&\u97f3\u4e50&\u7f8e\u98df&\u660e\u661f&\u52a8\u6f2b&\u5f71\u89c6&\u65f6\u5c1a',
    class_name:'\u6296\u97f3&\u5feb\u624b&\u5fae\u89c6&\u706b\u5c71&\u573a\u5e93&\u7f8e\u62cd&\u79d2\u62cd&\u5168\u6c11&\u6f8e\u6e43&\u597d\u5154&\u5f00\u773c&\u7f8e\u5973&\u641e\u7b11&\u793e\u4f1a&\u5f71\u89c6&\u97f3\u4e50&\u5a31\u4e50&\u6b63\u80fd\u91cf&\u751f\u6d3b&\u52a8\u6f2b&\u4f53\u80b2&\u7f8e\u98df&\u840c\u7cfb&\u65c5\u6e38&\u6e38\u620f&\u660e\u661f&\u65f6\u5c1a',
    // class_url:'douyin&kuaishou&weishi&huoshan&changku&tags/t-5L2T6IKy.html&meipai&miaopai&quanmin&lishipin&haotu&tags/t-576O5aWz.html&tags/t-5q2j6IO96YeP.html&tags/t-5pCe56yR.html&tags/t-56S+5Lya.html&tags/t-5ri45oiP.html&tags/t-5aix5LmQ.html&tags/t-5peF5ri4.html&tags/t-6JCM57O7.html&tags/t-55Sf5rS7.html&tags/t-6Z+z5LmQ.html&tags/t-576O6aOf.html&tags/t-5piO5pif.html&tags/t-5Yqo5ryr.html&tags/t-5b2x6KeG.html&tags/t-5pe25bCa.html',
    class_url:'douyin&kuaishou&weishi&huoshan&changku&meipai&miaopai&quanmin&lishipin&haotu&kaiyan&t-576O5aWz&t-5pCe56yR&t-56S+5Lya&t-5b2x6KeG&t-6Z+z5LmQ&t-5aix5LmQ&t-5q2j6IO96YeP&t-55Sf5rS7&t-5Yqo5ryr&t-5L2T6IKy&t-576O6aOf&t-6JCM57O7&t-5peF5ri4&t-5ri45oiP&t-5piO5pif&t-5pe25bCa',
    play_parse:true,
    lazy:'js:/kuaishou/.test(input)?input=jsp.pdfh(request("http://m.sharenice.net/mobile"+input.split("net")[1]),".video-play-box&&video&&src"):input=jsp.pdfh(request("http://m.sharenice.net/mobile"+input.split("net")[1]),".video-play-box&&video&&src")+"#.mp4"',
    limit:6,
    double:false,
    推荐:'*',
    一级:'.item-box&&ul&&li;a&&title;img&&data-original;;a&&href',
    二级:'*',
}