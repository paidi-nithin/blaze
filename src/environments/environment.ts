// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  redirectLoginUrl: 'https://accounts.alore.io/#/login?returnto=scrapper.alore.io',
  // coreBackendUrl:'https://scrapper.alore.io:9098',
  coreBackendUrl:'https://camp-test.alore.io:9092',
  accountsBaseUrl : 'https://accounts.alore.io:8081',
  loginPageUrl: 'http://localhost:4200',
  baseUrl: '/app/',
  clientID:'920341227171-8jbqm3n48ie3ha9ov9eo9slsvh5jmli1.apps.googleusercontent.com', 
  returnUrl :'camp-test.alore.io',
  assetIcons: '../../../../../assets/icon',
  profilestocrape:1, //step
  launchSettings:2, //step
  luanchproperresponse:3, // step
  launcherror:4, //step
  lauchManully:1, //launch options
  launchatspecifictime:2, // launchoptions
  once:1, //lauchType
  repeatedly:2, //launch type

  // scraper types
  profilescrapaer:1,
  companyScraper:2,

  
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.

// default user
// usrCompObj naman
//{"companyid":"1622853410230","userid":"1629348161852","token":"6e028895-c735-435b-9098-817a306fb92d"}

// {"companyid":"1622853410230","userid":"1629348161852","token":"ZXlKaGJHY2lPaUpTVXpJMU5pSXNJblI1Y0NJZ09pQWlTbGRVSWl3aWEybGtJaUE2SUNKSmRFVnhhMVowVm1wS2RqSk5lSFp3Tldsb05TMUJRMkZ2UjNsdVozQTVTRE5zYUc5b1VXeE1hSEJqSW4wLmV5SmxlSEFpT2pFMk5UTXlNRFl5TURZc0ltbGhkQ0k2TVRZMU1qYzNOREl3Tml3aWFuUnBJam9pTWpFNU9EZzJaakV0WmpSaU1TMDBZelV6TFdFNU56WXROemRrWXpnMk9UUTVaV0V3SWl3aWFYTnpJam9pYUhSMGNITTZMeTloZFhSb0xtRnNiM0psTG1sdk9qZzBORE12WVhWMGFDOXlaV0ZzYlhNdmJXRnpkR1Z5SWl3aVlYVmtJam9pWVdOamIzVnVkQ0lzSW5OMVlpSTZJakEzTlRjNE56TTJMVEkwT1dFdE5EVXhNQzA1WXpBeExXWm1PR0ppWmpkbFl6TXlPQ0lzSW5SNWNDSTZJa0psWVhKbGNpSXNJbUY2Y0NJNklrSnNZWHBsTFdGc2IzSmxJaXdpYzJWemMybHZibDl6ZEdGMFpTSTZJalF3WTJGallqUmhMVFJqWkdNdE5HRTNNaTA1TkdNNExXRXhZVEl6TUdZd05ERm1OaUlzSW1GamNpSTZJakVpTENKaGJHeHZkMlZrTFc5eWFXZHBibk1pT2xzaUlpd2lLaUpkTENKeVpXRnNiVjloWTJObGMzTWlPbnNpY205c1pYTWlPbHNpWkdWbVlYVnNkQzF5YjJ4bGN5MXRZWE4wWlhJaUxDSnZabVpzYVc1bFgyRmpZMlZ6Y3lJc0luVnRZVjloZFhSb2IzSnBlbUYwYVc5dUlsMTlMQ0p5WlhOdmRYSmpaVjloWTJObGMzTWlPbnNpWVdOamIzVnVkQ0k2ZXlKeWIyeGxjeUk2V3lKdFlXNWhaMlV0WVdOamIzVnVkQ0lzSW0xaGJtRm5aUzFoWTJOdmRXNTBMV3hwYm10eklpd2lkbWxsZHkxd2NtOW1hV3hsSWwxOWZTd2ljMk52Y0dVaU9pSmhaRzFwYmlCd2NtOW1hV3hsSUdWdFlXbHNJaXdpYzJsa0lqb2lOREJqWVdOaU5HRXROR05rWXkwMFlUY3lMVGswWXpndFlURmhNak13WmpBME1XWTJJaXdpWlcxaGFXeGZkbVZ5YVdacFpXUWlPblJ5ZFdVc0ltNWhiV1VpT2lKUFoyRWdVSFYwY21FZ1VISmhaR0Z1WVNJc0luQnlaV1psY25KbFpGOTFjMlZ5Ym1GdFpTSTZJbTluWVVCaGJHOXlaUzVwYnlJc0ltZHBkbVZ1WDI1aGJXVWlPaUpQWjJFaUxDSm1ZVzFwYkhsZmJtRnRaU0k2SWxCMWRISmhJRkJ5WVdSaGJtRWlMQ0psYldGcGJDSTZJbTluWVVCaGJHOXlaUzVwYnlKOS5DQzBvSE42bGtjMXBrajdnX2hxRUpCdlNvQWI3LXFMZ3VpV25hYmk2MnpFN2JxcWdqMWZnMFp3THdpajJuTHBTX1pwSjFrOTFlbzRWRnVpQU1nZ0JjMW5ELUJwTUx5ZlJ2VWNVYzBld19iMGV3RHlfa1g1M00wSkNUaVhjaENfUHIycWo3RHJRVC0wQ2lXMEFiSVpzZEtMZFlWZjN3UVJsb2gzZ25MU1JCSjFUaHdRR1h4TVNfTEN6OUVzXzJGbmp1blR5UEZJOFFxN0RBbWZMQzFGWTVlQnU0bURaMU1LV25UYWNTUHVjc3BpUlN6cHNDLXJObjFtQVMybmp1R2wyeEwwTkdELUxYbzJIT0JsU2hvLWJzZU9iUUZ6R0YzaHI2Mll2ZEM2R0lwV0ozRmFkQ3RfNGF1bWh5ZkEyTm9ROFZfNUtLTW1qUzN1VEJ4YTRXOFVFckE="}

//usrCompObj chandan
//{"companyid":"1622853410230","userid":"1625147126468","token":"0c39ebb8-971e-4f12-8de9-f40943b70939"}