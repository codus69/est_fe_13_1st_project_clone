const popup = document.querySelector("#popup");
const popupCloseBtn = document.querySelector(".close_btn");
const agree = document.querySelector("#agree");

// 쿠키 생성 함수
function createCookie(name, value, expire) {
  let today = new Date();
  today.setDate(today.getDate() + expire);
  document.cookie = `${name}=${value}; expires=${today.toUTCString()}; path=/`;
}

// 쿠키 확인 후 띄우기
if (document.cookie.includes("popup=안볼래")) {
  popup.close();
} else {
  // 브라우저가 안정적으로 뜬 후 열리도록 처리
  window.addEventListener("DOMContentLoaded", () => {
    if (!document.cookie.includes("popup=안볼래")) {
      popup.showModal();
    }
  });
}

// 닫기(확인) 버튼 이벤트
popupCloseBtn.addEventListener("click", () => {
  // 💡 체크박스가 진짜 체크되어 있는지 콘솔로 확인해보기 위한 코드
  console.log("체크박스 체크 여부: ", agree.checked);

  if (agree.checked) {
    createCookie("popup", "안볼래", 1); // 1일 동안 유지
    console.log("쿠키 생성 완료!");
  } else {
    createCookie("popup", "안볼래", -1); // 쿠키 삭제 효과
  }
  popup.close();
});
