/**
 * 影视TV 弹幕支持 
    * https://t.me/fongmi_offical/
    * https://github.com/FongMi/Release/tree/main/apk
 * Cookie设置
    * Cookie获取方法 https://ghproxy.net/https://raw.githubusercontent.com/UndCover/PyramidStore/main/list.md
 * Cookie设置方法1: DR-PY 后台管理界面
    * CMS后台管理 > 设置中心 > 环境变量 > {"bili_cookie":"XXXXXXX","vmid":"XXXXXX"} > 保存
 * Cookie设置方法2: 手动替换Cookie
    * 底下代码 headers的
    * "Cookie":"$bili_cookie"
    * 手动替换为
    * "Cookie":"\u5c06\u83b7\u53d6\u7684Cookie\u9ecf\u8d34\u5728\u8fd9"
 * 客户端长期Cookie设置教程:
 * 抓包哔哩手机端搜索access_key,取任意链接里的access_key和appkey在drpy环境变量中增加同名的环境变量即可
 * 此时哔哩.js这个解析可用于此源的解析线路用
 */

var rule = {
    title:'\u54d4\u54e9\u5f71\u89c6',
    host:'https://api.bilibili.com',
    url:'/fyclass-fypage&vmid=$vmid',
    detailUrl:'/pgc/view/web/season?season_id=fyid',
    filter_url:'fl={{fl}}',
    vmid获取教程:'\u767b\u5f55\u540e\u8bbf\u95eehttps://api.bilibili.com/x/web-interface/nav,\u641c\u7d22mid\u5c31\u662f,cookie\u9700\u8981 bili_jct,DedeUserID,SESSDATA\u53c2\u6570',
    searchUrl:'/x/web-interface/search/type?keyword=**&page=fypage&search_type=',
    searchable:1,
    filterable:1,
    quickSearch:0,
    headers:{
        'User-Agent':'PC_UA',
        "Referer": "https://www.bilibili.com",
        "Cookie":"$bili_cookie"
    },
    timeout:5000,
    class_name:'\u756a\u5267&\u56fd\u521b&\u7535\u5f71&\u7535\u89c6\u5267&\u7eaa\u5f55\u7247&\u7efc\u827a&\u5168\u90e8&\u8ffd\u756a&\u8ffd\u5267&\u65f6\u95f4\u8868',
    class_url:'1&4&2&5&3&7&\u5168\u90e8&\u8ffd\u756a&\u8ffd\u5267&\u65f6\u95f4\u8868',
    filter:{"\u5168\u90e8":[{"key":"tid","name":"\u5206\u7c7b","value":[{"n":"\u756a\u5267","v":"1"},{"n":"\u56fd\u521b","v":"4"},{"n":"\u7535\u5f71","v":"2"},{"n":"\u7535\u89c6\u5267","v":"5"},{"n":"\u8bb0\u5f55\u7247","v":"3"},{"n":"\u7efc\u827a","v":"7"}]},{"key":"order","name":"\u6392\u5e8f","value":[{"n":"\u64ad\u653e\u6570\u91cf","v":"2"},{"n":"\u66f4\u65b0\u65f6\u95f4","v":"0"},{"n":"\u6700\u9ad8\u8bc4\u5206","v":"4"},{"n":"\u5f39\u5e55\u6570\u91cf","v":"1"},{"n":"\u8ffd\u770b\u4eba\u6570","v":"3"},{"n":"\u5f00\u64ad\u65f6\u95f4","v":"5"},{"n":"\u4e0a\u6620\u65f6\u95f4","v":"6"}]},{"key":"season_status","name":"\u4ed8\u8d39","value":[{"n":"\u5168\u90e8","v":"-1"},{"n":"\u514d\u8d39","v":"1"},{"n":"\u4ed8\u8d39","v":"2%2C6"},{"n":"\u5927\u4f1a\u5458","v":"4%2C6"}]}],"\u65f6\u95f4\u8868":[{"key":"tid","name":"\u5206\u7c7b","value":[{"n":"\u756a\u5267","v":"1"},{"n":"\u56fd\u521b","v":"4"}]}]},
    play_parse:true,
    // play_json:[{re:'*', json:{jx:1, parse:0,header:JSON.stringify({"user-agent":"PC_UA"})}}],
    pagecount:{"1":1,"2":1,"3":1,"4":1,"5":1,"7":1,"\u65f6\u95f4\u8868":1},
    lazy:'',
    limit:5,
    推荐:'',
    推荐:'js:let d=[];function get_result(url){let videos=[];let html=request(url);let jo=JSON.parse(html);if(jo["code"]===0){let vodList=jo.result?jo.result.list:jo.data.list;vodList.forEach(function(vod){let aid=(vod["season_id"]+"").trim();let title=vod["title"].trim();let img=vod["cover"].trim();let remark=vod.new_ep?vod["new_ep"]["index_show"]:vod["index_show"];videos.push({vod_id:aid,vod_name:title,vod_pic:img,vod_remarks:remark})})}return videos}function get_rank(tid,pg){return get_result("https://api.bilibili.com/pgc/web/rank/list?season_type="+tid+"&pagesize=20&page="+pg+"&day=3")}function get_rank2(tid,pg){return get_result("https://api.bilibili.com/pgc/season/rank/web/list?season_type="+tid+"&pagesize=20&page="+pg+"&day=3")}function home_video(){let videos=get_rank(1).slice(0,5);[4,2,5,3,7].forEach(function(i){videos=videos.concat(get_rank2(i).slice(0,5))});return videos}VODS=home_video();',
    一级:'',
    一级:'js:let d=[];let vmid=input.split("vmid=")[1].split("&")[0];function get_result(url){let videos=[];let html=request(url);let jo=JSON.parse(html);if(jo["code"]===0){let vodList=jo.result?jo.result.list:jo.data.list;vodList.forEach(function(vod){let aid=(vod["season_id"]+"").trim();let title=vod["title"].trim();let img=vod["cover"].trim();let remark=vod.new_ep?vod["new_ep"]["index_show"]:vod["index_show"];videos.push({vod_id:aid,vod_name:title,vod_pic:img,vod_remarks:remark})})}return videos}function get_rank(tid,pg){return get_result("https://api.bilibili.com/pgc/web/rank/list?season_type="+tid+"&pagesize=20&page="+pg+"&day=3")}function get_rank2(tid,pg){return get_result("https://api.bilibili.com/pgc/season/rank/web/list?season_type="+tid+"&pagesize=20&page="+pg+"&day=3")}function get_zhui(pg,mode){let url="https://api.bilibili.com/x/space/bangumi/follow/list?type="+mode+"&follow_status=0&pn="+pg+"&ps=10&vmid="+vmid;return get_result(url)}function get_all(tid,pg,order,season_status){let url="https://api.bilibili.com/pgc/season/index/result?order="+order+"&pagesize=20&type=1&season_type="+tid+"&page="+pg+"&season_status="+season_status;return get_result(url)}function get_timeline(tid,pg){let videos=[];let url="https://api.bilibili.com/pgc/web/timeline/v2?season_type="+tid+"&day_before=2&day_after=4";let html=request(url);let jo=JSON.parse(html);if(jo["code"]===0){let videos1=[];let vodList=jo.result.latest;vodList.forEach(function(vod){let aid=(vod["season_id"]+"").trim();let title=vod["title"].trim();let img=vod["cover"].trim();let remark=vod["pub_index"]+"\u3000"+vod["follows"].replace("\u7cfb\u5217","");videos1.push({vod_id:aid,vod_name:title,vod_pic:img,vod_remarks:remark})});let videos2=[];for(let i=0;i<7;i++){let vodList=jo["result"]["timeline"][i]["episodes"];vodList.forEach(function(vod){if(vod["published"]+""==="0"){let aid=(vod["season_id"]+"").trim();let title=vod["title"].trim();let img=vod["cover"].trim();let date=vod["pub_ts"];let remark=date+"   "+vod["pub_index"];videos2.push({vod_id:aid,vod_name:title,vod_pic:img,vod_remarks:remark})}})}videos=videos2.concat(videos1)}return videos}function cate_filter(d,cookie){if(MY_CATE==="1"){return get_rank(MY_CATE,MY_PAGE)}else if(["2","3","4","5","7"].includes(MY_CATE)){return get_rank2(MY_CATE,MY_PAGE)}else if(MY_CATE==="\u5168\u90e8"){let tid=MY_FL.tid||"1";let order=MY_FL.order||"2";let season_status=MY_FL.season_status||"-1";return get_all(tid,MY_PAGE,order,season_status)}else if(MY_CATE==="\u8ffd\u756a"){return get_zhui(MY_PAGE,1)}else if(MY_CATE==="\u8ffd\u5267"){return get_zhui(MY_PAGE,2)}else if(MY_CATE==="\u65f6\u95f4\u8868"){let tid=MY_FL.tid||"1";return get_timeline(tid,MY_PAGE)}else{return[]}}VODS=cate_filter();',
    二级:{
        is_json:true,
        title:".result.title;.result.share_sub_title",
        img:".result.cover",
        desc:".result.new_ep.desc;.result.publish.pub_time;.result.subtitle",
        content:".result.evaluate",
        tabs:"js:pdfa=jsp.pdfa;TABS=['B\u7ad9']",
        lists:".result.episodes",
        list_text:'title',
        list_url:'cid',
    },
    二级:'',
    二级:'js:function zh(num){let p="";if(Number(num)>1e8){p=(num/1e8).toFixed(2)+"\u4ebf"}else if(Number(num)>1e4){p=(num/1e4).toFixed(2)+"\u4e07"}else{p=num}return p}let html=request(input);let jo=JSON.parse(html).result;let id=jo["season_id"];let title=jo["title"];let pic=jo["cover"];let areas=jo["areas"][0]["name"];let typeName=jo["share_sub_title"];let date=jo["publish"]["pub_time"].substr(0,4);let dec=jo["evaluate"];let remark=jo["new_ep"]["desc"];let stat=jo["stat"];let status="\u5f39\u5e55: "+zh(stat["danmakus"])+"\u3000\u70b9\u8d5e: "+zh(stat["likes"])+"\u3000\u6295\u5e01: "+zh(stat["coins"])+"\u3000\u8ffd\u756a\u8ffd\u5267: "+zh(stat["favorites"]);let score=jo.hasOwnProperty("rating")?"\u8bc4\u5206: "+jo["rating"]["score"]+"\u3000"+jo["subtitle"]:"\u6682\u65e0\u8bc4\u5206"+"\u3000"+jo["subtitle"];let vod={vod_id:id,vod_name:title,vod_pic:pic,type_name:typeName,vod_year:date,vod_area:areas,vod_remarks:remark,vod_actor:status,vod_director:score,vod_content:dec};let ja=jo["episodes"];let playurls1=[];let playurls2=[];ja.forEach(function(tmpJo){let eid=tmpJo["id"];let cid=tmpJo["cid"];let link=tmpJo["link"];let part=tmpJo["title"].replace("#","-")+" "+tmpJo["long_title"];playurls1.push(part+"$"+eid+"_"+cid);playurls2.push(part+"$"+link)});let playUrl=playurls1.join("#")+"$$$"+playurls2.join("#");vod["vod_play_from"]="B\u7ad9$$$bilibili";vod["vod_play_url"]=playUrl;VOD=vod;',
    搜索:'',
    搜索:'js:let url1=input+"media_bangumi";let url2=input+"media_ft";let html=request(url1);let msg=JSON.parse(html).message;if(msg!=="0"){VODS=[{vod_name:KEY+"\u27a2"+msg,vod_id:"no_data",vod_remarks:"\u522b\u70b9,\u7f3a\u5c11bili_cookie",vod_pic:"https://ghproxy.net/https://raw.githubusercontent.com/hjdhnx/dr_py/main/404.jpg"}]}else{let jo1=JSON.parse(html).data;html=request(url2);let jo2=JSON.parse(html).data;let videos=[];let vodList=[];if(jo1["numResults"]===0){vodList=jo2["result"]}else if(jo2["numResults"]===0){vodList=jo1["result"]}else{vodList=jo1["result"].concat(jo2["result"])}vodList.forEach(function(vod){let aid=(vod["season_id"]+"").trim();let title=KEY+"\u27a2"+vod["title"].trim().replace(\'<em class="keyword">\',"").replace("</em>","");let img=vod["cover"].trim();let remark=vod["index_show"];videos.push({vod_id:aid,vod_name:title,vod_pic:img,vod_remarks:remark})});VODS=videos}',
    lazy:'',
    lazy:`js:
        if (/^http/.test(input)) {
            input = {
                jx: 1,
                url: input,
                parse: 0,
                header: JSON.stringify({
                    "user-agent": "Mozilla/5.0"
                })
            }
        } else {
            let ids = input.split("_");
            let dan = 'https://api.bilibili.com/x/v1/dm/list.so?oid=' + ids[1];
            let result = {};
            let url = "https://api.bilibili.com/pgc/player/web/playurl?qn=116&ep_id=" + ids[0] + "&cid=" + ids[1];
            let html = request(url);
            let jRoot = JSON.parse(html);
            if (jRoot["message"] !== "success") {
                print("\u9700\u8981\u5927\u4f1a\u5458\u6743\u9650\u624d\u80fd\u89c2\u770b");
                input = ""
            } else {
                let jo = jRoot["result"];
                let ja = jo["durl"];
                let maxSize = -1;
                let position = -1;
                ja.forEach(function(tmpJo, i) {
                    if (maxSize < Number(tmpJo["size"])) {
                        maxSize = Number(tmpJo["size"]);
                        position = i
                    }
                });
                let url = "";
                if (ja.length > 0) {
                    if (position === -1) {
                        position = 0
                    }
                    url = ja[position]["url"]
                }
                result["parse"] = 0;
                result["playUrl"] = "";
                result["url"] = url;
                result["header"] = {
                    Referer: "https://www.bilibili.com",
                    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/100.0.4896.127 Safari/537.36"
                };
                result["contentType"] = "video/x-flv";
                result["danmaku"] = dan;
                input = result
            }
        }
    `,
}