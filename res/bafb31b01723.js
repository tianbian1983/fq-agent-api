var rule = {
    title:'\u873b\u8713FM',
    host:'http://www.qingting.fm',
    url:'/radiopage/fyclass/fypage',
    searchUrl:'',
    searchable:0,
    quickSearch:0,
    class_name:'\u5e7f\u4e1c&\u6d59\u6c5f&\u5317\u4eac&\u5929\u6d25&\u6cb3\u5317&\u4e0a\u6d77&\u5c71\u897f&\u5185\u8499\u53e4&\u8fbd\u5b81&\u5409\u6797&\u9ed1\u9f99\u6c5f&\u6c5f\u82cf&\u5b89\u5fbd&\u798f\u5efa&\u6c5f\u897f&\u5c71\u4e1c&\u6cb3\u5357&\u6e56\u5317&\u6e56\u5357&\u5e7f\u897f&\u6d77\u5357&\u91cd\u5e86&\u56db\u5ddd&\u8d35\u5dde&\u4e91\u5357&\u9655\u897f&\u7518\u8083&\u5b81\u590f&\u65b0\u7586&\u897f\u85cf&\u9752\u6d77&\u8d44\u8baf&\u97f3\u4e50&\u4ea4\u901a&\u7ecf\u6d4e&\u6587\u827a&\u90fd\u5e02&\u4f53\u80b2&\u53cc\u8bed&\u7efc\u5408&\u751f\u6d3b&\u65c5\u6e38&\u66f2\u827a&\u65b9\u8a00',
    class_url:'217&99&3&5&7&83&19&31&44&59&69&85&111&129&139&151&169&187&202&239&254&257&259&281&291&316&327&351&357&308&342&433&442&429&439&432&441&430&431&440&438&435&436&434',
    headers:{
        'User-Agent':'PC_UA'
    },
    timeout:5000,
    play_parse:true,
    play_json:0,
    lazy:'js:input=input.replace("www.qingting.fm/radios/","lhttp.qingting.fm/live/")+"/64k.mp3"',
    limit:6,
    double:false,
    //推荐:'*',
    一级:'.contentSec&&.radio;span&&Text;img&&src;.descRadio&&Text;a&&href',
    二级:'*',
    搜索:'',

    //是否启用辅助嗅探: 1,0
    sniffer:1,
    // 辅助嗅探规则
    isVideo:"http((?!http).){26,}\\.(m3u8|mp4|flv|avi|mkv|wmv|mpg|mpeg|mov|ts|3gp|rm|rmvb|asf|m4a|mp3|wma)",
}