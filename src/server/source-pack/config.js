// we all need a shoulder to cry on

export const SOURCES = [

    {
        key: '02movie',
        objectArgs: true,
        label: '02Movie',
        sourceFile: '02movie',
        proxyParam: '02m',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /02movie\.com/i,
            headers: {
                Referer: 'https://02movie.com/',
                Origin: 'https://02movie.com',
            },
        }],
    },

    {
        key: '3eyedraven',
        objectArgs: true,
        label: '3eyedraven',
        sourceFile: '3eyedraven',
        proxyParam: '3er',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: false,
        cdnHeaders: [{
            pattern: /3eyedraven\.watch/i,
            headers: {
                Referer: 'https://3eyedraven.watch/',
                Origin: 'https://3eyedraven.watch',
            },
        }],
    },

    {
        key: '4khdhub',
        objectArgs: true,
        label: '4KHDHub',
        sourceFile: '4khdhub',
        proxyParam: '4kh',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /4khdhub\.click|hubcloud\.mov|hubcloud\.cx/i,
            headers: {
                Referer: 'https://4khdhub.click/',
                Origin: 'https://4khdhub.click',
            },
        }],
    },

    {
        key: '4movies',
        objectArgs: true,
        label: '4Movies',
        sourceFile: '4movies',
        proxyParam: '4m',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /4movie\.in|aapanel\.devcorp\.me/i,
            headers: {
                Referer: 'https://4movie.in/',
                Origin: 'https://4movie.in',
            },
        }],
    },

    {
        key: '111477',
        objectArgs: true,
        label: '111477',
        sourceFile: '111477',
        proxyParam: 'a11',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /111477\.xyz/i,
            headers: {
                Referer: 'https://st.111477.xyz/',
                Origin: 'https://st.111477.xyz',
            },
        }],
    },

    {
        key: 'aether',
        objectArgs: true,
        label: 'Aether',
        sourceFile: 'aether',
        proxyParam: 'aet',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /raccoonunbutteredbagel\.zip|1x2\.space|kaxate\.fun|mechanicalserenity\.xyz|reelvault\.click|visionaryfounderslab\.site|goldenkite\.top|aether\.ist/i,
            headers: {
                Referer: 'https://aether.st/',
                Origin: 'https://aether.st',
            },
        }],
    },

    {
        key: 'anikoto',
        objectArgs: true,
        label: 'Anikoto',
        sourceFile: 'anikoto',
        proxyParam: 'ako',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /megaplay\.buzz|shiora\.top|nexabloom\.top/i,
            headers: {
                Referer: 'https://megaplay.buzz/',
                Origin: 'https://megaplay.buzz',
            },
        }],
    },

    {
        key: 'animeparadise',
        objectArgs: true,
        label: 'AnimeParadise',
        sourceFile: 'animeparadise',
        proxyParam: 'ap',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: false,
        dedicated: true,
        cdnHeaders: [{
            pattern: /animeparadise\.moe/i,
            headers: {
                Referer: 'https://animeparadise.moe/',
                Origin: 'https://animeparadise.moe',
            },
        }],
    },

    {
        key: 'anizone',
        objectArgs: true,
        label: 'AniZone',
        sourceFile: 'anizone',
        proxyParam: 'anz',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /anizone\.to/i,
            headers: {
                Referer: 'https://anizone.to/',
                Origin: 'https://anizone.to',
            },
        }],
    },

    {
        key: 'anthra',
        objectArgs: true,
        label: 'Anthra',
        sourceFile: 'anthra',
        proxyParam: 'ant',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /anthra\.to|shegu\.net|streamflix\.one/i,
            headers: {
                Referer: 'https://player.anthra.to/',
                Origin: 'https://player.anthra.to',
            },
        }],
    },

    {
        key: 'anilight',
        objectArgs: true,
        label: 'AniLight',
        sourceFile: 'anilight',
        proxyParam: 'anl',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /anilight\.live/i,
            headers: {
                Referer: 'https://anilight.live/',
                Origin: 'https://anilight.live',
            },
        }],
    },

    {
        key: 'anv',
        objectArgs: true,
        label: 'ANV',
        sourceFile: 'anv',
        proxyParam: 'anv',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /anv\.to/i,
            headers: {
                Referer: 'https://anv.to/',
                Origin: 'https://anv.to',
            },
        }],
    },

    {
        key: 'arc018',
        objectArgs: true,
        label: 'Arc018',
        sourceFile: 'arc018',
        proxyParam: 'arc',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        skipProxy: true,
        cdnHeaders: [{
            pattern: /vmptp\.online|vmpx\.online|kaembed\.net|vidmoly\.me|arc018\.stream/i,
            headers: {
                Referer: 'https://kaembed.net/',
                Origin: 'https://kaembed.net',
            },
        }],
    },

    {
        key: 'bikiniflix',
        objectArgs: true,
        label: 'BikiniFlix',
        sourceFile: 'bikiniflix',
        proxyParam: 'bkf',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: false,
        dedicated: true,
        cdnHeaders: [{
            pattern: /bikiniflix\.xyz/i,
            headers: {
                Referer: 'https://bikiniflix.xyz/',
                Origin: 'https://bikiniflix.xyz',
            },
        }],
    },

    {
        key: 'bmovies',
        objectArgs: true,
        label: 'bMovies',
        sourceFile: 'bmovies',
        proxyParam: 'bmv',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /movies\.banime\.top|hakunaymatata\.com/i,
            headers: {
                Referer: 'https://movies.banime.top/',
                Origin: 'https://movies.banime.top',
            },
        }],
    },

    {
        key: 'braflix',
        objectArgs: true,
        label: 'Braflix',
        sourceFile: 'braflix',
        proxyParam: 'bf',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /braflix\.dev/i,
            headers: {
                Referer: 'https://braflix.dev/',
                Origin: 'https://braflix.dev',
            },
        }],
    },

    {
        key: 'castle',
        objectArgs: true,
        label: 'Castle',
        sourceFile: 'castle',
        proxyParam: 'cst',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /hlowb\.com|hscow\.com/i,
            headers: {
                Referer: 'https://api.hlowb.com/',
                Origin: 'https://api.hlowb.com',
            },
        }],
    },

    {
        key: 'chillflix',
        objectArgs: true,
        label: 'ChillFlix',
        sourceFile: 'chillflix',
        proxyParam: 'cf',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /chillflix\.pw|chillflix\.lol|nextgencloudfabric\.com/i,
            headers: {
                Referer: 'https://www.chillflix.pw/',
                Origin: 'https://www.chillflix.pw',
            },
        }],
    },

    {
        key: 'cinejoy',
        objectArgs: true,
        label: 'Cinejoy',
        sourceFile: 'cinejoy',
        proxyParam: 'cj',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /cinejoy\.pk|wing\.st/i,
            headers: {
                Referer: 'https://cinejoy.pk/',
                Origin: 'https://cinejoy.pk',
            },
        }],
    },

    {
        key: 'cinemaos',
        objectArgs: true,
        label: 'CinemaOS',
        sourceFile: 'cinemaos',
        proxyParam: 'cos',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /cinemaos\.live/i,
            headers: {
                Referer: 'https://cinemaos.live/',
                Origin: 'https://cinemaos.live',
            },
        }],
    },

    {
        key: 'cinezo',
        objectArgs: true,
        label: 'Cinezo',
        sourceFile: 'cinezo',
        proxyParam: 'cz',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /flikhub\.net|punkflix\.net|cinezo\.live/i,
            headers: {
                Referer: 'https://player.cinezo.live/',
                Origin: 'https://player.cinezo.live',
            },
        }],
    },

    {
        key: 'cno',
        objectArgs: true,
        label: 'Cno',
        sourceFile: 'cno',
        proxyParam: 'cno',
        timeout: 25000,
        jitter: 300,
        retries: 1,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /beta\.cno\.to/i,
            headers: {
                Referer: 'https://beta.cno.to/',
                Origin: 'https://beta.cno.to',
            },
        }, {
            pattern: /cno\.to/i,
            headers: {
                Referer: 'https://cno.to/',
                Origin: 'https://cno.to',
            },
        }, {
            pattern: /dexter\.pw/i,
            headers: {
                Referer: 'https://dexter.pw/',
                Origin: 'https://dexter.pw',
            },
        }],
    },

    {
        key: 'cyneva',
        objectArgs: true,
        label: 'Cyneva',
        sourceFile: 'cyneva',
        proxyParam: 'cyn',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /cyneva\.space|cursed\.st|daoban\.lol|bright67\.online|lightspeed\.st|planetaryodyssey\.xyz|phim1280\.tv|hakunaymatata\.com/i,
            headers: {
                Referer: 'https://cyneva.space/',
                Origin: 'https://cyneva.space',
            },
        }],
    },

    {
        key: 'fmovies4u',
        objectArgs: true,
        label: 'Fmovies4U',
        sourceFile: 'fmovies4u',
        proxyParam: 'fm4u',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /fmfau\.com/i,
            headers: {
                Referer: 'https://fmfau.com/',
                Origin: 'https://fmfau.com',
            },
        }],
    },

    {
        key: 'framextv',
        objectArgs: true,
        label: 'FrameXTV',
        sourceFile: 'framextv',
        proxyParam: 'fxt',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /framextv\.cc|framextv\.tech|dragonballzfans\.xyz|streamos\.top|workers\.dev|films365\.org/i,
            headers: {
                Referer: 'https://framextv.cc/',
                Origin: 'https://framextv.cc',
            },
        }],
    },

    {
        key: 'fsonline',
        objectArgs: true,
        label: 'FSOnline',
        sourceFile: 'fsonline',
        proxyParam: 'fo',
        timeout: 20000,
        retries: 1,
        jitter: 0,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /vmpx\.online|fsonline\.app/i,
            headers: {
                Referer: 'https://player.fsonline.app/',
                Origin: 'https://player.fsonline.app',
            },
        }],
    },

    {
        key: 'fusionmovies',
        objectArgs: true,
        label: 'FusionMovies',
        sourceFile: 'fusionmovies',
        proxyParam: 'fmv',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /loadshare\.org/i,
            headers: {
                Referer: 'https://www4.fusionmovies.to/',
                Origin: 'https://www4.fusionmovies.to',
            },
        }],
    },

    {
        key: 'hdhub',
        objectArgs: true,
        label: 'HDHub',
        sourceFile: 'hdhub',
        proxyParam: 'hdh',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /hdhub\.thevolecitor\.qzz\.io/i,
            headers: {
                Referer: 'https://hdhub.thevolecitor.qzz.io/',
                Origin: 'https://hdhub.thevolecitor.qzz.io',
            },
        }],
    },

    {
        key: 'hdplay4u',
        objectArgs: true,
        label: 'HDPlay4u',
        sourceFile: 'hdplay4u',
        proxyParam: 'hp4u',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /hdplay4u\.tv|furiosamedia\.vip/i,
            headers: {
                Referer: 'https://hdplay4u.tv/',
                Origin: 'https://hdplay4u.tv',
            },
        }],
    },

    {
        key: 'hicine',
        objectArgs: true,
        label: 'Hicine',
        sourceFile: 'hicine',
        proxyParam: 'hc',
        timeout: 30000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /hicine\.sbs|grekot\.workers\.dev|yolku\.workers\.dev|vcloud\.beer/i,
            headers: {
                Referer: 'https://api.hicine.sbs/',
                Origin: 'https://api.hicine.sbs',
            },
        }],
    },

    {
        key: 'hexa',
        objectArgs: true,
        label: 'Hexa',
        sourceFile: 'hexa',
        proxyParam: 'hx',
        timeout: 30000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /hexa\.su|flixer\.su/i,
            headers: {
                Referer: 'https://hexa.su/',
                Origin: 'https://hexa.su',
            },
        }],
    },

    {
        key: 'kickassanime',
        objectArgs: true,
        label: 'KickAssAnime',
        sourceFile: 'kickassanime',
        proxyParam: 'kaa',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /krussdomi\.com/i,
            headers: {
                Referer: 'https://kaa.lt/',
                Origin: 'https://kaa.lt',
            },
        }],
    },

    {
        key: 'hyper',
        objectArgs: true,
        label: 'Hyper',
        sourceFile: 'hyper',
        proxyParam: 'hyp',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /hakunaymatata\.com/i,
            headers: {
                Referer: 'https://mzfi.me/',
                Origin: 'https://mzfi.me',
            },
        }],
    },

    {
        key: 'kisskh',
        objectArgs: true,
        label: 'KissKH',
        sourceFile: 'kisskh',
        proxyParam: 'kk',
        timeout: 30000,
        jitter: 500,
        retries: 1,
        dedicated: true,
        cdnHeaders: [{
            pattern: /cdnvideo11\.shop|kisskh\.do/i,
            headers: {
                Referer: 'https://kisskh.do/',
                Origin: 'https://kisskh.do',
            },
        }],
    },

    {
        key: 'lemovie',
        objectArgs: true,
        label: 'LEMovie',
        sourceFile: 'lemovie',
        proxyParam: 'lem',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /lemovie\.site/i,
            headers: {
                Referer: 'https://embed.lemovie.site/',
                Origin: 'https://embed.lemovie.site',
            },
        }],
    },

    {
        key: 'levidia',
        objectArgs: true,
        label: 'LeVidia',
        sourceFile: 'levidia',
        proxyParam: 'lv',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /wootly\.ch|nebula\.to|jabroni\.mov|levidia\.ch/i,
            headers: {
                Referer: 'https://web.wootly.ch/',
                Origin: 'https://web.wootly.ch',
            },
        }],
    },

    {
        key: 'lime',
        objectArgs: true,
        label: 'Lime',
        sourceFile: 'lime',
        proxyParam: 'lm2',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /lime\.sarl|scrapethisalldaystillwontfixyourtrashysite\.lol/i,
            headers: {
                Referer: 'https://lime.sarl/',
                Origin: 'https://lime.sarl',
            },
        }],
    },

    {
        key: 'lmscript',
        objectArgs: true,
        label: 'LMScript',
        sourceFile: 'lmscript',
        proxyParam: 'lmsc',
        timeout: 20000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /cavagathens\.shop|lmscript\.xyz/i,
            headers: {
                Referer: 'https://lookmovie2.to/',
                Origin: 'https://lookmovie2.to',
            },
        }],
    },

    {
        key: 'lookmovie',
        objectArgs: true,
        label: 'LookMovie',
        sourceFile: 'lookmovie',
        proxyParam: 'lm',
        timeout: 20000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        verifyHeaders: {
            'Accept-Language': 'en-US,en;q=0.9',
        },
        cdnHeaders: [{
            pattern: /cavagathens\.shop|lookmovie2\.to|lookmovie\.foundation/i,
            headers: {
                Referer: 'https://www.lookmovie2.to/',
                Origin: 'https://www.lookmovie2.to',
            },
        }],
    },

    {
        key: 'meowtv',
        objectArgs: true,
        label: 'MeowTV',
        sourceFile: 'meowtv',
        proxyParam: 'mtv',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /meowtv\.ru/i,
            headers: {
                Referer: 'https://meowtv.ru/',
                Origin: 'https://meowtv.ru',
            },
        }],
    },

    {
        key: 'movenerds',
        objectArgs: true,
        label: 'MoverNerds',
        sourceFile: 'movenerds',
        proxyParam: 'mnr',
        timeout: 30000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /movenerds\.space/i,
            headers: {
                Referer: 'https://movenerds.space/',
                Origin: 'https://movenerds.space',
            },
        }],
    },

    {
        key: 'movienerds',
        objectArgs: true,
        label: 'MovieNerds',
        sourceFile: 'movienerds',
        proxyParam: 'mvi',
        timeout: 35000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /movienerds\.online|planetaryodyssey\.xyz|fcxmb\.com/i,
            headers: {
                Referer: 'https://vidrock.net/',
                Origin: 'https://vidrock.net',
            },
        }],
    },

    {
        key: 'movy',
        objectArgs: true,
        label: 'Movy',
        sourceFile: 'movy',
        proxyParam: 'mv',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /wecollege\.net|movy\.sx|goldenkite\.top/i,
            headers: {
                Referer: 'https://www.movy.sx/',
                Origin: 'https://www.movy.sx',
            },
        }],
    },

    {
        key: 'mynimeku',
        objectArgs: true,
        label: 'Mynimeku',
        sourceFile: 'mynimeku',
        proxyParam: 'mnk',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /mydriveku\.my\.id|mynimeku\.com/i,
            headers: {
                Referer: 'https://www.mynimeku.com/',
                Origin: 'https://www.mynimeku.com',
            },
        }],
    },

    {
        key: 'netmirror',
        objectArgs: true,
        label: 'NetMirror',
        sourceFile: 'netmirror',
        proxyParam: 'nm',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /hakunaymatata\.com|mzfi\.me|netmirror\.gold/i,
            headers: {
                Referer: 'https://mzfi.me/',
                Origin: 'https://mzfi.me',
            },
        }],
    },

    {
        key: 'netplayz',
        objectArgs: true,
        label: 'NetPlayz',
        sourceFile: 'netplayz',
        proxyParam: 'npz',
        timeout: 30000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /fcxmb\.com|hscow\.com/i,
            headers: {
                Referer: 'https://netplayz.icu/',
                Origin: 'https://netplayz.icu',
            },
        }],
    },

    {
        key: 'pengu',
        objectArgs: true,
        label: 'Pengu',
        sourceFile: 'pengu',
        proxyParam: 'pg',
        timeout: 25000,
        jitter: 500,
        retries: 1,
        multiUrl: true,
        disabled: false,
    },

    {
        key: 'play4u',
        objectArgs: true,
        label: 'Play4u',
        sourceFile: 'play4u',
        proxyParam: 'p4u',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /play4u\.org/i,
            headers: {
                Referer: 'https://play4u.org/',
                Origin: 'https://play4u.org',
            },
        }],
    },

    {
        key: 'purstream',
        objectArgs: true,
        sourceFile: 'purstream',
        label: 'Purstream',
        proxyParam: 'ps',
        timeout: 20000,
        jitter: 500,
        retries: 2,
        dedicated: true,
        cdnHeaders: [{
            pattern: /purstream\.ad|finepulfe\.xyz/i,
            headers: {
                Referer: 'https://purstream.ad/',
                Origin: 'https://purstream.ad',
            },
        }],
    },

    {
        key: 'reanime',
        objectArgs: true,
        label: 'ReAnime',
        sourceFile: 'reanime',
        proxyParam: 'rea',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /flixcloud\.cc/i,
            headers: {
                Referer: 'https://flixcloud.cc/',
                Origin: 'https://flixcloud.cc',
            },
        }],
    },

    {
        key: 'rivestream',
        objectArgs: true,
        label: 'RiveStream',
        sourceFile: 'rivestream',
        proxyParam: 'rs',
        timeout: 30000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /rivestream\.app|corsflix\.net|hakunaymatata\.com|rousav\.tech/i,
            headers: {
                Referer: 'https://www.rivestream.app/',
                Origin: 'https://www.rivestream.app',
            },
        }],
    },

    {
        key: 'showbox',
        objectArgs: true,
        label: 'FEB',
        sourceFile: 'showbox',
        proxyParam: 'sbx',
        timeout: 30000,
        jitter: 500,
        retries: 1,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /febbox\.com|showbox\.media|shegu\.net/i,
            headers: {
                Referer: 'https://www.febbox.com/',
                Origin: 'https://www.febbox.com',
            },
        }],
    },

    {
        key: 'stardusty',
        objectArgs: true,
        label: 'Stardusty',
        sourceFile: 'stardusty',
        proxyParam: 'std',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /stardusty\.net|hscow\.com|fcxmb\.com|planetaryodyssey\.xyz/i,
            headers: {
                Referer: 'https://stardusty.net/',
                Origin: 'https://stardusty.net',
            },
        }],
    },

    {
        key: 'streamrip',
        objectArgs: true,
        label: 'Streamrip',
        sourceFile: 'streamrip',
        proxyParam: 'srip',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /streamrip\.fun/i,
            headers: {
                Referer: 'https://streamrip.fun/',
                Origin: 'https://streamrip.fun',
            },
        }],
    },

    {
        key: 'subsl',
        objectArgs: true,
        label: 'SubSL',
        sourceFile: 'subsl',
        proxyParam: 'sbl',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /subsl\.top|fbcdn\.net|trycloudflare\.com/i,
            headers: {
                Referer: 'https://subsl.top/',
                Origin: 'https://subsl.top',
            },
        }],
    },

    {
        key: 'taroflix',
        objectArgs: true,
        label: 'TaroFlix',
        sourceFile: 'taroflix',
        proxyParam: 'tf',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /starkio\.cyou|taroflix\.net|workers\.dev/i,
            headers: {
                Referer: 'https://taroflix.net/',
                Origin: 'https://taroflix.net',
            },
        }],
    },

    {
        key: 'tattooin',
        objectArgs: true,
        label: 'Tattooin',
        sourceFile: 'tattooin',
        proxyParam: 'tt',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /tattooin\.ru/i,
            headers: {
                Referer: 'https://tattooin.ru/',
                Origin: 'https://tattooin.ru',
            },
        }],
    },

    {
        key: 'streamlyfun',
        objectArgs: true,
        label: 'StreamlyFun',
        sourceFile: 'streamlyfun',
        proxyParam: 'sf',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /streamlyfun\.nl|streamlyfun\.in|streamly-.*\.b-cdn\.net/i,
            headers: {
                Referer: 'https://streamlyfun.nl/',
                Origin: 'https://streamlyfun.nl',
            },
        }],
    },

    {
        key: 'thugtv',
        objectArgs: true,
        label: 'ThugTV',
        sourceFile: 'thugtv',
        proxyParam: 'tv',
        timeout: 30000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /thugtv\.st/i,
            headers: {
                Referer: 'https://thugtv.st/',
                Origin: 'https://thugtv.st',
            },
        }, {
            pattern: /thugtv\.online|fcxmb\.com|hscow\.com/i,
            headers: {
                Referer: 'https://thugtv.online/',
                Origin: 'https://thugtv.online',
            },
        }],
    },

    {
        key: 'todaytvseries',
        objectArgs: true,
        label: 'TodayTVSeries',
        sourceFile: 'todaytvseries',
        proxyParam: 'tts',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /todaytvseries1\.com/i,
            headers: {
                Referer: 'https://www.todaytvseries1.com/',
                Origin: 'https://www.todaytvseries1.com',
            },
        }],
    },

    {
        key: 'toonix',
        objectArgs: true,
        label: 'Toonix',
        sourceFile: 'toonix',
        proxyParam: 'tnx',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /toonix\.bond/i,
            headers: {
                Referer: 'https://toonix.bond/',
                Origin: 'https://toonix.bond',
            },
        }],
    },

    {
        key: 'torrentio',
        objectArgs: true,
        label: 'Torrentio',
        sourceFile: 'torrentio',
        proxyParam: 'tio',
        timeout: 30000,
        jitter: 500,
        retries: 1,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /torrentio\.to|fcxmb\.com/i,
            headers: {
                Referer: 'https://stream.vidplay.to/',
                Origin: 'https://stream.vidplay.to',
            },
        }],
    },

    {
        key: 'tungtube',
        objectArgs: true,
        label: 'TungTube',
        sourceFile: 'tungtube',
        proxyParam: 'tng',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /tung\.download/i,
            headers: {
                Referer: 'https://media.tung.download/',
                Origin: 'https://media.tung.download',
            },
        }],
    },

    {
        key: 'vegamovies',
        objectArgs: true,
        label: 'Vegamovies',
        sourceFile: 'vegamovies',
        proxyParam: 'vmv',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /vegamovies\.com|downloads\.googleusercontent\.com/i,
            headers: {
                Referer: 'https://vegamovies.com/',
                Origin: 'https://vegamovies.com',
            },
        }],
    },

    {
        key: 'vegaplay',
        objectArgs: true,
        label: 'VegaPlay',
        sourceFile: 'vegaplay',
        proxyParam: 'vgp',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /vegaplay\.im/i,
            headers: {
                Referer: 'https://vegaplay.im/',
                Origin: 'https://vegaplay.im',
            },
        }],
    },

    {
        key: 'vidapi',
        objectArgs: true,
        label: 'VidAPI',
        sourceFile: 'vidapi',
        proxyParam: 'va',
        timeout: 25000,
        jitter: 500,
        retries: 1,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /vaplayer\.ru|streamimdb\.ru|nextgencloudfabric\.com|stellarconductornexus\.com|naturalwoodfinishes\.space|marshlandbirds\.space/i,
            headers: {
                Referer: 'https://stellarconductornexus.com/',
                Origin: 'https://stellarconductornexus.com',
            },
        }],
    },

    {
        key: 'vidlink',
        objectArgs: true,
        label: 'Vidlink',
        sourceFile: 'vidlink',
        proxyParam: 'vl',
        timeout: 20000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [{
            pattern: /vidlink\.pro|hakunaymatata\.com|fzmovies\.cms/i,
            headers: {
                Referer: 'https://vidlink.pro/',
                Origin: 'https://vidlink.pro',
            },
        }],
    },

    {
        key: 'vidly',
        objectArgs: true,
        label: 'Vidly',
        sourceFile: 'vidly',
        proxyParam: 'vdly',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /rousav\.tech|hakunaymatata\.com|johndoesdmc\.workers\.dev|vidly\.pro/i,
            headers: {
                Referer: 'https://vidly.pro/',
                Origin: 'https://vidly.pro',
            },
        }],
    },

    {
        key: 'vidnext',
        objectArgs: true,
        label: 'VidNext',
        sourceFile: 'vidnext',
        proxyParam: 'vn',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /vidnext\.pro|whoareyoucdn\.lol|layoutofnon\.lol/i,
            headers: {
                Referer: 'https://vidnext.pro/',
                Origin: 'https://vidnext.pro',
            },
        }],
    },

    {
        key: 'vidrift',
        objectArgs: true,
        label: 'ViDrift',
        sourceFile: 'vidrift',
        proxyParam: 'vdr',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /vidrift\.in|vidrift\.net/i,
            headers: {
                Referer: 'https://embed.vidrift.in/',
                Origin: 'https://embed.vidrift.in',
            },
        }],
    },

    {
        key: 'vidsrcmov',
        objectArgs: true,
        label: 'VidSrc',
        sourceFile: 'vidsrcmov',
        proxyParam: 'vsm',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /vidsrc\.mov|vidsrc\.sh|stellarconductornexus\.com|naturalwoodfinishes\.space|marshlandbirds\.space|simplewaysimproveindoorairquality\.space/i,
            headers: {
                Referer: 'https://stellarconductornexus.com/',
                Origin: 'https://stellarconductornexus.com',
            },
        }],
    },

    {
        key: 'vidy',
        objectArgs: true,
        label: 'Vidy',
        sourceFile: 'vidy',
        proxyParam: 'vy',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /wecollege\.net|vidy\.st/i,
            headers: {
                Referer: 'https://www.vidy.st/',
                Origin: 'https://www.vidy.st',
            },
        }],
    },

    {
        key: 'vidzee',
        objectArgs: true,
        label: 'VidZee',
        sourceFile: 'vidzee',
        proxyParam: 'vz',
        timeout: 20000,
        sourcesTimeout: 10000,
        jitter: 400,
        retries: 3,
        dedicated: true,
        verifyHeaders: {
            Accept: '/',
            'Accept-Language': 'en-US,en;q=0.9',
            Referer: 'https://player.vidzee.wtf',
            Origin: 'https://player.vidzee.wtf',
        },
        cdnHeaders: [{
            pattern: /vidzee\.wtf/i,
            headers: {
                Referer: 'https://player.vidzee.wtf/',
                Origin: 'https://player.vidzee.wtf',
            },
        }],
    },

    {
        key: 'watchout',
        objectArgs: true,
        label: 'Watchout',
        sourceFile: 'watchout',
        proxyParam: 'wo',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /mountainviewfinance\.cfd|vidout\.pages\.dev/i,
            headers: {
                Referer: 'https://vidout.pages.dev/',
                Origin: 'https://vidout.pages.dev',
            },
        }],
    },

    {
        key: 'xpass',
        objectArgs: true,
        label: 'XPass',
        sourceFile: 'xpass',
        proxyParam: 'xpass',
        timeout: 50000,
        jitter: 500,
        retries: 1,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /xpass\.top|1x2\.space|shegu\.net|p1m\.workers\.dev|p6l\.workers\.dev/i,
            headers: {
                Referer: 'https://play.xpass.top/',
                Origin: 'https://play.xpass.top',
            },
        }],
    },

    {
        key: 'yastream',
        objectArgs: true,
        label: 'YaStream',
        sourceFile: 'yastream',
        proxyParam: 'ya',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        cdnHeaders: [{
            pattern: /tamthai\.de|cdnvideo11\.shop/i,
            headers: {
                Referer: 'https://yastream.tamthai.de/',
                Origin: 'https://yastream.tamthai.de',
            },
        }],
    },

    {
        key: 'yesmovies',
        objectArgs: true,
        label: 'YesMovies',
        sourceFile: 'yesmovies',
        proxyParam: 'ym',
        timeout: 25000,
        jitter: 500,
        retries: 2,
        multiUrl: true,
        dedicated: true,
        cdnHeaders: [
            {
                pattern: /ployan\.me/i,
                headers: {
                    Referer: 'https://ployan.me/',
                    Origin: 'https://ployan.me',
                },
            },
            {
                pattern: /giobeqw\.com|s1q2105\.com/i,
                headers: {
                    Referer: 'https://giobeqw.com/',
                    Origin: 'https://giobeqw.com',
                },
            },
        ],
    },

];

export const HEALTH_PROBE_ID = '155';
export const SOURCE_MAP = Object.fromEntries(SOURCES.map(s => [s.key, s]));
export const DEDICATED_SOURCES = SOURCES.filter(s => s.dedicated);
export const AGGREGATOR_SOURCES = SOURCES.filter(s => !s.dedicated);
export default SOURCES;
