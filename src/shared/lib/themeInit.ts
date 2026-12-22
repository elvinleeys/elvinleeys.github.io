export const THEME_KEY = "theme";

// 화면이 그려지기 전에 저장된 테마를 적용해 깜빡임을 막는다 (<head>에서 실행)
export const themeInitScript = `try{if(localStorage.getItem("${THEME_KEY}")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;
