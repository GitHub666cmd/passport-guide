import type { CityData } from "@/types";

export const citiesData: Record<string, CityData> = {
  "广西-贵港": {
    province: "广西",
    city: "贵港",
    cityEn: "Guigang",
    localNotes:
      "贵港市实行全国通办，本市及外省户籍居民可凭身份证办理护照和港澳通行证。港北区主大厅已迁至圣湖路1号政务服务中心，部分资料仍保留旧地址荷城路969号，建议出发前电话确认。",
    defaultDistrict: "港北区",
    districts: {
      港北区: {
        name: "港北区",
        offices: [
          {
            id: "guigang-gangbei-main",
            name: "贵港市公安局出入境接待大厅",
            address: "港北区圣湖路1号贵港市政务服务中心2楼83-93号",
            phone: "0775-6790331",
            hours: {
              weekday: "09:00-12:00, 13:30-16:30",
              saturday: "09:00-12:00",
            },
            selfService: true,
            notes: "大厅旁设有24小时自助签注机，可办理港澳再次签注。原址为荷城路969号，现已搬迁至此。",
          },
        ],
      },
      覃塘区: {
        name: "覃塘区",
        offices: [
          {
            id: "guigang-qintang",
            name: "贵港市公安局覃塘分局出入境接待大厅",
            address: "覃塘区中山大道556号",
            phone: "0775-4868380",
            hours: {
              weekday: "08:30-12:00, 14:30-17:30",
            },
            selfService: false,
            notes: "车管、户政、出入境“一窗通办”试点。",
          },
        ],
      },
      桂平市: {
        name: "桂平市",
        offices: [
          {
            id: "guigang-guiping",
            name: "桂平市公安局出入境接待大厅",
            address: "桂平市郁江大桥南岸桥头交警大队（原车管所）一楼",
            phone: "0775-3383272",
            hours: {
              weekday: "09:00-12:00, 14:00-17:00",
              saturday: "09:00-12:00",
            },
            selfService: false,
            notes: "已搬迁至郁江大桥南岸桥头交警大队一楼，原桂江西路政务服务中心地址不再使用。",
          },
        ],
      },
      平南县: {
        name: "平南县",
        offices: [
          {
            id: "guigang-pingnan",
            name: "平南县公安局出入境管理大队",
            address: "平南县平南街道平丹路1号",
            phone: "0775-7822763",
            hours: {
              weekday: "09:00-12:00, 14:00-17:00",
              saturday: "09:00-12:00",
            },
            selfService: false,
          },
        ],
      },
    },
  },

  "广西-南宁": {
    province: "广西",
    city: "南宁",
    cityEn: "Nanning",
    localNotes: "南宁市公安局出入境接待大厅位于良庆区南宁市民中心，支持全市通办。",
    defaultDistrict: "良庆区",
    districts: {
      良庆区: {
        name: "良庆区",
        offices: [
          {
            id: "nanning-main",
            name: "南宁市公安局出入境接待大厅",
            address: "良庆区玉洞大道33号南宁市民中心B座4楼",
            phone: "0771-12367",
            hours: {
              weekday: "09:00-12:00, 13:00-16:30",
              saturday: "09:00-12:00",
            },
            selfService: true,
            notes: "市民中心设有24小时自助服务区。",
          },
        ],
      },
    },
  },

  "广西-柳州": {
    province: "广西",
    city: "柳州",
    cityEn: "Liuzhou",
    localNotes: "柳州市出入境业务实行一窗受理，建议提前预约。",
    defaultDistrict: "城中区",
    districts: {
      城中区: {
        name: "城中区",
        offices: [
          {
            id: "liuzhou-main",
            name: "柳州市公安局出入境接待大厅",
            address: "城中区文昌路66号文昌综合楼政务服务中心",
            phone: "0772-12367",
            hours: {
              weekday: "09:00-12:00, 13:00-16:30",
            },
            selfService: false,
          },
        ],
      },
    },
  },

  "广西-桂林": {
    province: "广西",
    city: "桂林",
    cityEn: "Guilin",
    localNotes: "桂林市出入境接待大厅支持护照、港澳通行证及签注业务。",
    defaultDistrict: "临桂区",
    districts: {
      临桂区: {
        name: "临桂区",
        offices: [
          {
            id: "guilin-main",
            name: "桂林市公安局出入境接待大厅",
            address: "临桂区西城中路69号创业大厦西辅楼政务服务中心",
            phone: "0773-12367",
            hours: {
              weekday: "09:00-12:00, 13:30-16:30",
            },
            selfService: false,
          },
        ],
      },
    },
  },

  "广东-深圳": {
    province: "广东",
    city: "深圳",
    cityEn: "Shenzhen",
    localNotes:
      "深圳实行“全城通办”，户籍及持居住证的非深户可在任意出入境大厅办理。",
    defaultDistrict: "罗湖区",
    districts: {
      罗湖区: {
        name: "罗湖区",
        offices: [
          {
            id: "shenzhen-main",
            name: "深圳市公安局出入境接待大厅",
            address: "罗湖区解放路4016号",
            phone: "0755-84465000",
            hours: {
              weekday: "09:00-12:00, 14:00-18:00",
              saturday: "09:00-12:00, 14:00-16:00",
            },
            selfService: true,
            notes: "设有24小时自助服务区。",
          },
        ],
      },
      福田区: {
        name: "福田区",
        offices: [
          {
            id: "shenzhen-futian",
            name: "福田公安分局出入境服务大厅",
            address: "福田区福强路3028号沙咀大厦",
            phone: "0755-82918708",
            hours: {
              weekday: "09:00-12:00, 14:00-18:00",
            },
            selfService: true,
          },
        ],
      },
    },
  },

  "广东-广州": {
    province: "广东",
    city: "广州",
    cityEn: "Guangzhou",
    localNotes:
      "广州市实行“全城通办”，本市户籍居民可跨区办理。",
    defaultDistrict: "越秀区",
    districts: {
      越秀区: {
        name: "越秀区",
        offices: [
          {
            id: "guangzhou-main",
            name: "广州市公安局出入境接待大厅",
            address: "越秀区人民北路688号流花展览中心8号馆",
            phone: "020-12345",
            hours: {
              weekday: "09:00-12:00, 13:00-17:00",
              saturday: "09:00-12:00",
            },
            selfService: true,
          },
        ],
      },
    },
  },

  "北京-北京": {
    province: "北京",
    city: "北京",
    cityEn: "Beijing",
    localNotes: "北京市实行全国通办，非京籍凭身份证即可办理。",
    defaultDistrict: "东城区",
    districts: {
      东城区: {
        name: "东城区",
        offices: [
          {
            id: "beijing-main",
            name: "北京市公安局出入境接待大厅",
            address: "东城区安定门东大街2号",
            phone: "010-12367",
            hours: {
              weekday: "09:00-17:00",
              saturday: "09:00-16:30",
            },
            selfService: true,
          },
        ],
      },
    },
  },

  "上海-上海": {
    province: "上海",
    city: "上海",
    cityEn: "Shanghai",
    localNotes: "上海市出入境管理局提供全市通办服务。",
    defaultDistrict: "浦东新区",
    districts: {
      浦东新区: {
        name: "浦东新区",
        offices: [
          {
            id: "shanghai-main",
            name: "上海市公安局出入境管理局",
            address: "浦东新区民生路1500号",
            phone: "021-12367",
            hours: {
              weekday: "09:00-17:00",
              saturday: "09:00-17:00",
            },
            selfService: true,
          },
        ],
      },
    },
  },

  "四川-成都": {
    province: "四川",
    city: "成都",
    cityEn: "Chengdu",
    localNotes: "成都市出入境接待大厅支持护照、港澳通行证及签注业务。",
    defaultDistrict: "武侯区",
    districts: {
      武侯区: {
        name: "武侯区",
        offices: [
          {
            id: "chengdu-main",
            name: "成都市公安局出入境接待大厅",
            address: "武侯区天府大道北段2032号天府新城会议中心",
            phone: "028-12367",
            hours: {
              weekday: "09:00-12:00, 13:00-17:00",
            },
            selfService: true,
          },
        ],
      },
    },
  },

  "浙江-杭州": {
    province: "浙江",
    city: "杭州",
    cityEn: "Hangzhou",
    localNotes: "杭州市出入境接待大厅实行“一窗受理、集成服务”。",
    defaultDistrict: "上城区",
    districts: {
      上城区: {
        name: "上城区",
        offices: [
          {
            id: "hangzhou-main",
            name: "杭州市公安局出入境接待大厅",
            address: "上城区望江街道婺江路169号",
            phone: "0571-12367",
            hours: {
              weekday: "09:00-12:00, 13:30-17:00",
            },
            selfService: true,
          },
        ],
      },
    },
  },

  "广西-梧州": {
    province: "广西",
    city: "梧州",
    cityEn: "Wuzhou",
    localNotes: "梧州市出入境业务实行全国通办，建议提前通过移民局12367小程序预约。",
    defaultDistrict: "长洲区",
    districts: {
      长洲区: {
        name: "长洲区",
        offices: [
          {
            id: "wuzhou-main",
            name: "梧州市公安局出入境接待大厅",
            address: "长洲区三龙大道红岭大厦政务服务中心",
            phone: "0774-12367",
            hours: { weekday: "09:00-12:00, 13:30-16:30" },
            selfService: false,
          },
        ],
      },
    },
  },

  "广西-北海": {
    province: "广西",
    city: "北海",
    cityEn: "Beihai",
    localNotes: "北海市出入境接待大厅支持护照、港澳通行证及签注业务办理。",
    defaultDistrict: "海城区",
    districts: {
      海城区: {
        name: "海城区",
        offices: [
          {
            id: "beihai-main",
            name: "北海市公安局出入境接待大厅",
            address: "海城区北部湾中路60号",
            phone: "0779-12367",
            hours: { weekday: "08:00-12:00, 15:00-18:00" },
            selfService: false,
          },
        ],
      },
    },
  },

  "广西-防城港": {
    province: "广西",
    city: "防城港",
    cityEn: "Fangchenggang",
    localNotes: "防城港市出入境业务实行全国通办。",
    defaultDistrict: "港口区",
    districts: {
      港口区: {
        name: "港口区",
        offices: [
          {
            id: "fangchenggang-main",
            name: "防城港市公安局出入境接待大厅",
            address: "港口区北部湾大道148号政务服务中心",
            phone: "0770-12367",
            hours: { weekday: "09:00-12:00, 13:30-16:30" },
            selfService: false,
          },
        ],
      },
    },
  },

  "广西-钦州": {
    province: "广西",
    city: "钦州",
    cityEn: "Qinzhou",
    localNotes: "钦州市出入境接待大厅支持全国通办。",
    defaultDistrict: "钦南区",
    districts: {
      钦南区: {
        name: "钦南区",
        offices: [
          {
            id: "qinzhou-main",
            name: "钦州市公安局出入境接待大厅",
            address: "钦南区金海湾东大街8号政务服务中心",
            phone: "0777-12367",
            hours: { weekday: "09:00-12:00, 14:00-17:00" },
            selfService: false,
          },
        ],
      },
    },
  },

  "广西-玉林": {
    province: "广西",
    city: "玉林",
    cityEn: "Yulin",
    localNotes: "玉林市出入境业务实行全国通办，建议提前预约。",
    defaultDistrict: "玉州区",
    districts: {
      玉州区: {
        name: "玉州区",
        offices: [
          {
            id: "yulin-main",
            name: "玉林市公安局出入境接待大厅",
            address: "玉州区玉东大道秀水路口政务服务中心",
            phone: "0775-12367",
            hours: { weekday: "09:00-12:00, 13:30-16:30" },
            selfService: false,
          },
        ],
      },
    },
  },

  "广西-百色": {
    province: "广西",
    city: "百色",
    cityEn: "Baise",
    localNotes: "百色市出入境接待大厅支持护照、港澳通行证及签注业务办理。",
    defaultDistrict: "右江区",
    districts: {
      右江区: {
        name: "右江区",
        offices: [
          {
            id: "baise-main",
            name: "百色市公安局出入境接待大厅",
            address: "右江区园博园三路政务服务中心",
            phone: "0776-12367",
            hours: { weekday: "09:00-12:00, 13:30-16:30" },
            selfService: false,
          },
        ],
      },
    },
  },

  "广西-贺州": {
    province: "广西",
    city: "贺州",
    cityEn: "Hezhou",
    localNotes: "贺州市出入境业务实行全国通办。",
    defaultDistrict: "八步区",
    districts: {
      八步区: {
        name: "八步区",
        offices: [
          {
            id: "hezhou-main",
            name: "贺州市公安局出入境接待大厅",
            address: "八步区太白西路161号政务服务中心",
            phone: "0774-12367",
            hours: { weekday: "09:00-12:00, 13:30-16:30" },
            selfService: false,
          },
        ],
      },
    },
  },

  "广西-河池": {
    province: "广西",
    city: "河池",
    cityEn: "Hechi",
    localNotes: "河池市出入境接待大厅支持全国通办。",
    defaultDistrict: "宜州区",
    districts: {
      宜州区: {
        name: "宜州区",
        offices: [
          {
            id: "hechi-main",
            name: "河池市公安局出入境接待大厅",
            address: "宜州区庆远镇中山大道6号政务服务中心",
            phone: "0778-12367",
            hours: { weekday: "09:00-12:00, 14:00-17:00" },
            selfService: false,
          },
        ],
      },
    },
  },

  "广西-来宾": {
    province: "广西",
    city: "来宾",
    cityEn: "Laibin",
    localNotes: "来宾市出入境业务实行全国通办。",
    defaultDistrict: "兴宾区",
    districts: {
      兴宾区: {
        name: "兴宾区",
        offices: [
          {
            id: "laibin-main",
            name: "来宾市公安局出入境接待大厅",
            address: "兴宾区红水河大道331号政务服务中心",
            phone: "0772-12367",
            hours: { weekday: "09:00-12:00, 13:30-16:30" },
            selfService: false,
          },
        ],
      },
    },
  },

  "广西-崇左": {
    province: "广西",
    city: "崇左",
    cityEn: "Chongzuo",
    localNotes: "崇左市出入境接待大厅支持护照、港澳通行证及签注业务办理。",
    defaultDistrict: "江州区",
    districts: {
      江州区: {
        name: "江州区",
        offices: [
          {
            id: "chongzuo-main",
            name: "崇左市公安局出入境接待大厅",
            address: "江州区石景林路政务服务中心",
            phone: "0771-12367",
            hours: { weekday: "09:00-12:00, 14:00-17:00" },
            selfService: false,
          },
        ],
      },
    },
  },
};

export function getCityDataKey(province: string, city: string): string {
  return `${province}-${city}`;
}

export function getCityData(province: string, city: string): CityData | null {
  return citiesData[getCityDataKey(province, city)] || null;
}

export function hasCityData(province: string, city: string): boolean {
  return getCityDataKey(province, city) in citiesData;
}

export const supportedCities = Object.values(citiesData).map((data) => ({
  province: data.province,
  city: data.city,
  cityEn: data.cityEn,
}));

