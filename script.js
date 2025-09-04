function changeText() {
    const intro = document.getElementById('intro');
    const messages = [
        '위쪽 메뉴에서 보고 싶은 항목을 눌러보세요.',
        '저의 이름을 영어로 표현하면 Chaewon Kim 입니다.'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    intro.textContent = randomMessage;
}


// class=hidden인 요소들을 다 찾음
const hiddenElements = document.querySelectorAll('.hidden');

// observe함수에 걸리고, 그 요소가 화면에 등장하거나 화면에서 나갈시(entries[i].isIntersecting로 감지) IntersectionObserver객체의 생성자에 정의해둔 function이 실행됨
//function이 호출될 때는 hiddenElements[i]자체가 들어오는게 아니라 해당요소(entries[i].target)를 감싼 보고서가 들어옴
const observer = new IntersectionObserver(function(entries) {
  for (let i = 0; i < entries.length; i++) {
    if (entries[i].isIntersecting) {
        //class=show를 붙여줌
      entries[i].target.classList.add('show');
    }
  }
});

// observer로 hidden 요소들 하나씩 감시 시작
for (let i = 0; i < hiddenElements.length; i++) {
  observer.observe(hiddenElements[i]);
}


const buttons = document.querySelectorAll('#personality button');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const desc = button.nextElementSibling;
        if (desc.style.display === 'block') {
            desc.style.display = 'none'; // 이미 보이면 숨김
        } else {
            desc.style.display = 'block'; // 숨겨져 있으면 보임
        }
    });
});

// 페이지 로드 시 환영 메시지
window.addEventListener('load', () => {
    console.log('웹사이트가 성공적으로 로드되었습니다!');
});