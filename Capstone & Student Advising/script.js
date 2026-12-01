document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const menuToggleBtn = document.getElementById('menuToggleBtn');
  const closeSidebarBtn = document.getElementById('closeSidebarBtn');

  const navItems = document.querySelectorAll('.nav-item');
  const viewSections = document.querySelectorAll('.view-section');
  const pageTitle = document.getElementById('pageTitle');

  // Mobile drawer toggle
  function openSidebar() {
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('active');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
  }

  menuToggleBtn.addEventListener('click', openSidebar);
  closeSidebarBtn.addEventListener('click', closeSidebar);
  sidebarOverlay.addEventListener('click', closeSidebar);

  // Switch between dashboard views
  const viewTitles = {
    overview: 'Overview',
    capstone: 'My Capstone',
    progress: 'Academic Progress',
    appointments: 'Appointments',
    messages: 'Messages',
    settings: 'Settings'
  };

  navItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetView = btn.getAttribute('data-view');

      navItems.forEach((item) => item.classList.remove('active'));
      btn.classList.add('active');

      viewSections.forEach((section) => section.classList.remove('active'));
      const activeSection = document.getElementById('view-' + targetView);
      if (activeSection) {
        activeSection.classList.add('active');
      }

      pageTitle.textContent = viewTitles[targetView] || 'Overview';
      closeSidebar();
    });
  });

  // Interactive Deliverable Checkboxes
  const taskList = document.getElementById('taskList');
  const taskCounter = document.getElementById('taskCounter');

  function updateTaskCounter() {
    const checkboxes = taskList.querySelectorAll('input[type="checkbox"]');
    const checkedCount = Array.from(checkboxes).filter((cb) => cb.checked).length;
    taskCounter.textContent = checkedCount + ' of ' + checkboxes.length + ' done';
Sent
  }

  taskList.addEventListener('change', (e) => {
    if (e.target.matches('input[type="checkbox"]')) {
      const li = e.target.closest('.task-item');
      li.classList.toggle('done', e.target.checked);
      updateTaskCounter();
    }
  });

  // Appointment Modal Controls
  const appointmentModal = document.getElementById('appointmentModal');
  const viewAppointmentBtn = document.getElementById('viewAppointmentBtn');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const confirmModalBtn = document.getElementById('confirmModalBtn');
  const rescheduleBtn = document.getElementById('rescheduleBtn');

  function openModal() {
    appointmentModal.classList.add('open');
    appointmentModal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    appointmentModal.classList.remove('open');
    appointmentModal.setAttribute('aria-hidden', 'true');
  }

  viewAppointmentBtn.addEventListener('click', openModal);
  closeModalBtn.addEventListener('click', closeModal);
  confirmModalBtn.addEventListener('click', closeModal);
  appointmentModal.addEventListener('click', (e) => {
    if (e.target === appointmentModal) closeModal();
  });

  rescheduleBtn.addEventListener('click', () => {
    document.querySelector('[data-view="appointments"]').click();
  });

  // Quick Reply in Messages View
  const replyForm = document.getElementById('replyForm');
  const replyInput = document.getElementById('replyInput');
  const messageThread = document.querySelector('.message-thread');

  if (replyForm) {
    replyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = replyInput.value.trim();
      if (!text) return;

      const bubble = document.createElement('div');
      bubble.className = 'message-bubble';
      bubble.innerHTML = `
        <div class="msg-meta"><strong>Alex Morgan (You)</strong> • Just now</div>
        <p></p>
      `;
      bubble.querySelector('p').textContent = text;
      messageThread.appendChild(bubble);
      replyInput.value = '';
    });
  }
});