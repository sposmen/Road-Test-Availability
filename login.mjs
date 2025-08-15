import axios from "axios";

export const login = () => {
  console.log('Login...')
  const loginRequest = axios.create({
    baseURL: 'https://onlinebusiness.icbc.com/deas-api/v1',
    timeout: 5000,
    headers: {
      "accept": "application/json, text/plain, */*",
      "cache-control": "no-cache, no-store",
      "content-type": "application/json",
      "expires": "0",
      "pragma": "no-cache",
      "Referer": "https://onlinebusiness.icbc.com/webdeas-ui/login;type=driver",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/100.0.4896.75 Safari/537.36"
    }
  });

  return loginRequest.put('/webLogin/webLogin', {
    "drvrLastName": process.env.LAST_NAME,
    "licenceNumber": process.env.LICENSE_NUMBER,
    "keyword": process.env.ENTER_KEYWORD
  })
}
