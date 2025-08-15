const aPosID = process.env.A_POS_ID;
const daysToCheck = process.env.DAYS_TO_CHECK;

export const checkExact = true;
// export const checkExact = false;

export const checkRange = { after: process.env.FROM_DATE, to: process.env.TO_DATE };

export const basicConfig = {
  licenseNumber: process.env.LICENSE_NUMBER,
  lastName: process.env.LAST_NAME,
  keyword: process.env.ENTER_KEYWORD
}

const userData = (({ licenseNumber, lastName }) => (
  { lastName, licenseNumber }
))(basicConfig);

const checkPointConfig = {
  ...userData,
  aPosID,
  prfDaysOfWeek: daysToCheck,
  examType: "5-R-1",
  ignoreReserveTime: false,
  prfPartsOfDay: "[0,1]",
}

export const checkPoint = () => {
  return {
    ...checkPointConfig,
    examDate: (new Date).toISOString().split('T')[0]
  }
};

export const signAuth = (auth) => ({
  baseURL: 'https://onlinebusiness.icbc.com/deas-api/v1',
  timeout: 5000,
  headers: {
    "accept": "application/json, text/plain, */*",
    "accept-language": "en-US,en;q=0.9,es;q=0.8",
    "Authorization": auth,
    "cache-control": "no-cache",
    "content-type": "application/json",
    "pragma": "no-cache",
    "Referer": "https://onlinebusiness.icbc.com/webdeas-ui/booking",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "sec-ch-ua-mobile": "?0",
    "sec-ch-ua-platform": "macOS",
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36"
  }
})

export const nextCheck = () => {
  const minutesInterval = 4 + (Math.random() * 6);
  console.log(`Will try again in ${minutesInterval} minutes`)
  return minutesInterval * 60 * 1000;
}
