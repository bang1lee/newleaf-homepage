const button = document.querySelector('#device-alert');
const feedback = document.querySelector('#device-feedback');
let registration;

async function prepare() {
  if (!('serviceWorker' in navigator) || !('Notification' in window) ||
      !('showNotification' in ServiceWorkerRegistration.prototype)) {
    feedback.textContent = '이 환경에서는 기기 알림을 시험할 수 없습니다. 초대장에서 캘린더 일정 파일을 받을 수 있습니다.';
    return;
  }
  try {
    await navigator.serviceWorker.register('./sw.js');
    registration = await navigator.serviceWorker.ready;
    button.disabled = false;
  } catch {
    feedback.textContent = '기기 알림을 준비하지 못했습니다. 캘린더 일정 파일을 이용해 주세요.';
  }
}
button.addEventListener('click', async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      feedback.textContent = '알림 권한이 꺼져 있습니다. 내 일정은 이 화면에서 계속 확인할 수 있습니다.';
      return;
    }
    await registration.showNotification('뉴리프 행사 캘린더', {
      body: '기기 알림 예시입니다. 눌러서 내 일정을 열어 보세요.', tag: 'newleaf-calendar-preview', icon:'./icon-192.png'
    });
    feedback.textContent = '이 기기에 시험 알림을 보냈습니다.';
  } catch { feedback.textContent = '기기 알림을 표시하지 못했습니다.'; }
});
prepare();
