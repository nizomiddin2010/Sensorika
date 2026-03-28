var menuToggle = document.getElementById("menuToggle");
var mobilePanel = document.getElementById("mobilePanel");
var themeToggle = document.getElementById("themeToggle");
var searchToggle = document.getElementById("searchToggle");
var searchPanel = document.getElementById("searchPanel");
var searchInput = document.getElementById("studentSearch");
var searchButton = document.getElementById("studentSearchBtn");
var loadMoreStudentsBtn = document.getElementById("loadMoreStudentsBtn");
var loginForm = document.getElementById("loginForm");
var registerName = document.getElementById("registerName");
var registerLogin = document.getElementById("registerLogin");
var toast = document.getElementById("toast");
var registrationsList = document.getElementById("registrationsList");
var studentsGrid = document.getElementById("studentsGrid");
var menuLinks = document.querySelectorAll(".mobile-menu a");
var cabinetAuthForm = document.getElementById("cabinetAuthForm");
var cabinetAuthLogin = document.getElementById("cabinetAuthLogin");
var cabinetAuthPassword = document.getElementById("cabinetAuthPassword");
var cabinetAuthHint = document.getElementById("cabinetAuthHint");
var cabinetNameField = document.getElementById("cabinetName");
var cabinetPhoneField = document.getElementById("cabinetPhone");
var cabinetAvatar = document.getElementById("cabinetAvatar");
var adminPanelLink = document.getElementById("adminPanelLink");
var adminPanel = document.getElementById("adminPanel");
var adminRegistrationsList = document.getElementById("adminRegistrationsList");
var adminAddStudentBtn = document.getElementById("adminAddStudentBtn");
var adminStudentModal = document.getElementById("adminStudentModal");
var adminStudentClose = document.getElementById("adminStudentClose");
var adminStudentForm = document.getElementById("adminStudentForm");
var adminStudentCreatedHint = document.getElementById("adminStudentCreatedHint");
var cabinetSidebar = document.getElementById("cabinetSidebar");
var cabinetMenuButton = document.getElementById("cabinetMenuButton");
var cabinetSchoolBtn = document.getElementById("cabinetSchoolBtn");
var cabinetBalanceSection = document.getElementById("cabinetBalanceSection");
var cabinetAlertSection = document.getElementById("cabinetAlertSection");
var cabinetGridSection = document.getElementById("cabinetGridSection");
var cabinetResultsSection = document.getElementById("cabinetResultsSection");
var userMenuToggle = document.getElementById("userMenuToggle");
var cabinetUserMenu = document.querySelector(".cabinet-user-menu");
var openProfileBtn = document.getElementById("openProfileBtn");
var openPasswordBtn = document.getElementById("openPasswordBtn");
var logoutBtn = document.getElementById("logoutBtn");
var profileModal = document.getElementById("profileModal");
var passwordModal = document.getElementById("passwordModal");
var profileClose = document.getElementById("profileClose");
var passwordClose = document.getElementById("passwordClose");
var profileName = document.getElementById("profileName");
var profilePhone = document.getElementById("profilePhone");
var profileLogin = document.getElementById("profileLogin");
var passwordForm = document.getElementById("passwordForm");
var initialVisibleCount = 14;
var visibleStudentsCount = 14;

var fallbackStudents = [
  {
    fullName: "BATUROV SAMIR SUXROB O'G'LI",
    subject: "Python dasturlash",
    group: "PYTHON",
    groupNumber: "36"
  },
  {
    fullName: "VAHOBOV ISROIL VOHIDOVICH",
    subject: "Python dasturlash",
    group: "PYTHON",
    groupNumber: "36"
  },
  {
    fullName: "GASANOV ARTYOM VLADLENOVICH",
    subject: "Python dasturlash",
    group: "PYTHON",
    groupNumber: "36"
  },
  {
    fullName: "ZIYODULLAYEV JAHONGIR JASUROVICH",
    subject: "Python dasturlash",
    group: "PYTHON",
    groupNumber: "36"
  },
  {
    fullName: "QODIROV BEHZOD SHAVKAT O'G'LI",
    subject: "Python dasturlash",
    group: "PYTHON",
    groupNumber: "36"
  },
  {
    fullName: "MANSUROV ELBEK MANSUROVICH",
    subject: "Python dasturlash",
    group: "PYTHON",
    groupNumber: "36"
  }
];

var loadedStudents = [];
var loadedAdmin = {
  name: "Admin",
  phone: "Tizim administratori",
  login: "admin",
  password: "admin123"
};

function showToast(text) {
  if (!toast) {
    return;
  }

  toast.textContent = text;
  toast.classList.add("show");

  setTimeout(function () {
    toast.classList.remove("show");
  }, 2000);
}

function getRegistrations() {
  var stored = localStorage.getItem("registrations");

  if (!stored) {
    return [];
  }

  try {
    return JSON.parse(stored);
  } catch (error) {
    return [];
  }
}

function saveRegistrations(list) {
  localStorage.setItem("registrations", JSON.stringify(list));
}

function getSavedAdmin() {
  var stored = localStorage.getItem("savedAdminCredentials");

  if (!stored) {
    return loadedAdmin;
  }

  try {
    return JSON.parse(stored);
  } catch (error) {
    return loadedAdmin;
  }
}

function saveAdminCredentials(admin) {
  localStorage.setItem("savedAdminCredentials", JSON.stringify(admin));
}

function getManagedStudents() {
  var stored = localStorage.getItem("managedStudents");

  if (!stored) {
    return [];
  }

  try {
    return JSON.parse(stored);
  } catch (error) {
    return [];
  }
}

function saveManagedStudents(list) {
  localStorage.setItem("managedStudents", JSON.stringify(list));
}

function saveActiveUser(user, isAdmin) {
  localStorage.setItem("registeredName", user.name);
  localStorage.setItem("registeredPhone", user.phone);
  localStorage.setItem("registeredLogin", user.login);
  localStorage.setItem("registeredPassword", user.password);
  sessionStorage.setItem("cabinetName", user.name);
  sessionStorage.setItem("cabinetPhone", user.phone);

  if (isAdmin) {
    sessionStorage.setItem("isAdmin", "true");
  } else {
    sessionStorage.removeItem("isAdmin");
  }
}

function normalizeStudents(list) {
  var normalized = [];

  for (var i = 0; i < list.length; i++) {
    normalized.push({
      id: list[i].id,
      name: list[i].fullName,
      subject: list[i].subject,
      group: list[i].group,
      groupNumber: list[i].groupNumber
    });
  }

  return normalized;
}

async function loadStudentsFromDatabase() {
  try {
    var response = await fetch("database.html");
    var html = await response.text();
    var parser = new DOMParser();
    var doc = parser.parseFromString(html, "text/html");
    var dataNode = doc.getElementById("students-data");
    var adminNode = doc.getElementById("admin-data");
    var authNode = doc.getElementById("student-auth-data");

    if (adminNode) {
      loadedAdmin = JSON.parse(adminNode.textContent);
    }

    if (!localStorage.getItem("savedAdminCredentials")) {
      saveAdminCredentials(loadedAdmin);
    }

    if (!dataNode) {
      loadedStudents = normalizeStudents(fallbackStudents);
      return;
    }

    loadedStudents = normalizeStudents(JSON.parse(dataNode.textContent));

    if (authNode) {
      var authList = JSON.parse(authNode.textContent);
      var authById = {};

      for (var i = 0; i < authList.length; i++) {
        authById[authList[i].id] = authList[i];
      }

      for (var j = 0; j < loadedStudents.length; j++) {
        var authItem = authById[loadedStudents[j].id];

        if (!authItem) {
          continue;
        }

        loadedStudents[j].login = authItem.login;
        loadedStudents[j].password = authItem.password;
      }
    }
  } catch (error) {
    loadedStudents = normalizeStudents(fallbackStudents);
  }
}

function getAllStudents() {
  var registrations = getRegistrations();
  var result = loadedStudents.slice();
  var managedStudents = getManagedStudents();

  for (var m = 0; m < managedStudents.length; m++) {
    result.push(managedStudents[m]);
  }

  for (var i = 0; i < registrations.length; i++) {
    result.push({
      name: registrations[i].name,
      subject: registrations[i].subject,
      group: registrations[i].group,
      groupNumber: registrations[i].groupNumber,
      login: registrations[i].login,
      password: registrations[i].password,
      phone: registrations[i].phone
    });
  }

  return result;
}

function getNextStudentId() {
  var students = getAllStudents();
  var maxId = 0;

  for (var i = 0; i < students.length; i++) {
    if (typeof students[i].id === "number" && students[i].id > maxId) {
      maxId = students[i].id;
    }
  }

  return maxId + 1;
}

function getNextStudentLogin() {
  var students = getAllStudents();
  var maxNumber = 0;

  for (var i = 0; i < students.length; i++) {
    var login = students[i].login || "";
    var match = login.match(/^s(\d+)$/i);

    if (!match) {
      continue;
    }

    var currentNumber = parseInt(match[1], 10);

    if (currentNumber > maxNumber) {
      maxNumber = currentNumber;
    }
  }

  return "s" + String(maxNumber + 1).padStart(4, "0");
}

function getInitials(name) {
  var parts = name.split(" ");
  var initials = "";

  for (var i = 0; i < parts.length; i++) {
    if (parts[i]) {
      initials += parts[i].charAt(0);
    }

    if (initials.length === 2) {
      break;
    }
  }

  return initials;
}

function createStudentCard(student) {
  return (
    '<article class="student-card">' +
    '<div class="student-card__thumb">' +
    '<span class="student-card__initials">' + getInitials(student.name) + "</span>" +
    "</div>" +
    '<div class="student-card__content">' +
    '<span class="student-card__tag">' + student.subject + "</span>" +
    "<h2>" + student.name + "</h2>" +
    '<p>"' + student.group + '" ' + student.groupNumber + " - guruh bitiruvchisi</p>" +
    '<a href="#">O\'quvchi haqida</a>' +
    "</div>" +
    "</article>"
  );
}

function renderStudentCards() {
  if (!studentsGrid) {
    return;
  }

  var students = getAllStudents();
  var html = "";
  var limit = Math.min(visibleStudentsCount, students.length);

  for (var i = 0; i < limit; i++) {
    html += createStudentCard(students[i]);
  }

  studentsGrid.innerHTML = html;

  if (loadMoreStudentsBtn) {
    if (students.length <= visibleStudentsCount) {
      loadMoreStudentsBtn.style.display = "inline-flex";
      loadMoreStudentsBtn.disabled = true;
      loadMoreStudentsBtn.textContent = "Hammasi ko'rsatildi";
    } else {
      loadMoreStudentsBtn.style.display = "inline-flex";
      loadMoreStudentsBtn.disabled = false;
      loadMoreStudentsBtn.textContent = "Yana ko'rish";
    }
  }
}

function renderRegistrations(target) {
  if (!target) {
    return;
  }

  var allRegistrations = getRegistrations();

  if (allRegistrations.length === 0) {
    target.innerHTML = '<p class="auth-card__hint">Hozircha registratsiyalar yo\'q.</p>';
    return;
  }

  var html = "";

  for (var i = 0; i < allRegistrations.length; i++) {
    html +=
      '<article class="registration-item">' +
      '<div class="registration-item__actions">' +
      '<button class="registration-delete-btn" type="button" data-registration-index="' + i + '">O\'chirish</button>' +
      "</div>" +
      "<span>Ism</span>" +
      "<strong>" + allRegistrations[i].name + "</strong>" +
      "<span>Login</span>" +
      "<strong>" + allRegistrations[i].login + "</strong>" +
      "<span>Parol</span>" +
      "<strong>" + allRegistrations[i].password + "</strong>" +
      "</article>";
  }

  target.innerHTML = html;
}

function deleteRegistration(index) {
  var registrations = getRegistrations();

  if (index < 0 || index >= registrations.length) {
    return;
  }

  registrations.splice(index, 1);
  saveRegistrations(registrations);
  renderRegistrations(adminRegistrationsList);
  showToast("Registratsiya o'chirildi");
}

function searchStudent() {
  if (!searchInput) {
    return;
  }

  var searchValue = searchInput.value.toLowerCase().trim();
  var studentCards = document.querySelectorAll(".student-card");
  var found = false;

  for (var i = 0; i < studentCards.length; i++) {
    var title = studentCards[i].querySelector("h2").textContent.toLowerCase();

    studentCards[i].classList.remove("found");
    studentCards[i].style.display = "grid";

    if (searchValue === "") {
      continue;
    }

    if (title.indexOf(searchValue) !== -1) {
      studentCards[i].classList.add("found");
      found = true;
    } else {
      studentCards[i].style.display = "none";
    }
  }

  if (searchValue === "") {
    showToast("Qidiruv tozalandi");
  } else if (found) {
    showToast("Bitiruvchi topildi");
  } else {
    showToast("Mos ism topilmadi");
  }
}

if (menuToggle) {
  menuToggle.addEventListener("click", function () {
    mobilePanel.classList.toggle("show");
  });
}

for (var i = 0; i < menuLinks.length; i++) {
  menuLinks[i].addEventListener("click", function () {
    mobilePanel.classList.remove("show");
  });
}

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
  });
}

if (searchToggle) {
  searchToggle.addEventListener("click", function () {
    searchPanel.classList.toggle("show");

    if (searchPanel.classList.contains("show") && searchInput) {
      searchInput.focus();
    }
  });
}

if (searchButton) {
  searchButton.addEventListener("click", searchStudent);
}

if (loadMoreStudentsBtn) {
  loadMoreStudentsBtn.addEventListener("click", function () {
    visibleStudentsCount += initialVisibleCount;
    renderStudentCards();
  });
}

if (searchInput) {
  searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      searchStudent();
    }
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var loginUser = document.getElementById("loginUser");
    var loginPassword = document.getElementById("loginPassword");
    var nameValue = registerName.value.trim();
    var phoneValue = loginUser.value.trim();
    var loginValue = registerLogin.value.trim();
    var passwordValue = loginPassword.value.trim();

    if (nameValue === "" || phoneValue === "" || loginValue === "" || passwordValue === "") {
      showToast("Ism, telefon, login va parolni kiriting");
      return;
    }

    var students = getAllStudents();

    for (var i = 0; i < students.length; i++) {
      if (students[i].login === loginValue) {
        showToast("Bu login band. Boshqasini kiriting");
        return;
      }
    }

    var registrations = getRegistrations();
    var newRegistration = {
      name: nameValue,
      login: loginValue,
      password: passwordValue
    };

    registrations.push(newRegistration);
    saveRegistrations(registrations);
    saveActiveUser(
      {
        name: nameValue,
        phone: phoneValue,
        login: loginValue,
        password: passwordValue
      },
      false
    );
    showToast("Registratsiya saqlandi");
    window.location.href = "cabinet-login.html";
  });
}

if (cabinetAuthForm) {
  cabinetAuthForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var enteredLogin = cabinetAuthLogin.value.trim();
    var enteredPassword = cabinetAuthPassword.value.trim();
    var students = getAllStudents();
    var matchedUser = null;
    var adminData = getSavedAdmin();

    if (enteredLogin === adminData.login && enteredPassword === adminData.password) {
      saveActiveUser(
        {
          name: adminData.name,
          phone: adminData.phone,
          login: enteredLogin,
          password: enteredPassword
        },
        true
      );
      window.location.href = "cabinet.html";
      return;
    }

    for (var i = 0; i < students.length; i++) {
      if (students[i].login === enteredLogin && students[i].password === enteredPassword) {
        matchedUser = students[i];
        break;
      }
    }

    if (matchedUser) {
      saveActiveUser(matchedUser, false);
      window.location.href = "cabinet.html";
      return;
    }

    cabinetAuthHint.textContent = "Login yoki parol noto'g'ri.";
  });
}

if (registrationsList) {
  renderRegistrations(registrationsList);
}

if (cabinetNameField || cabinetPhoneField) {
  var savedCabinetName = sessionStorage.getItem("cabinetName");
  var savedCabinetPhone = sessionStorage.getItem("cabinetPhone");
  var isAdminSession = sessionStorage.getItem("isAdmin") === "true";

  if (savedCabinetName && cabinetNameField) {
    cabinetNameField.textContent = savedCabinetName;
  }

  if (savedCabinetPhone && cabinetPhoneField) {
    cabinetPhoneField.textContent = savedCabinetPhone;
  }

  if (cabinetAvatar) {
    cabinetAvatar.textContent = (savedCabinetName || "F").charAt(0).toUpperCase();
  }

  if (isAdminSession) {
    document.body.classList.add("admin-only");

    if (adminPanelLink) {
      adminPanelLink.classList.remove("hidden");
    }

    if (adminAddStudentBtn) {
      adminAddStudentBtn.classList.remove("hidden");
    }

    if (adminPanel) {
      adminPanel.classList.remove("hidden");
    }

    if (cabinetSidebar) {
      cabinetSidebar.classList.add("hidden");
    }

    if (cabinetMenuButton) {
      cabinetMenuButton.classList.add("hidden");
    }

    if (cabinetSchoolBtn) {
      cabinetSchoolBtn.classList.add("hidden");
    }

    if (cabinetBalanceSection) {
      cabinetBalanceSection.classList.add("hidden");
    }

    if (cabinetAlertSection) {
      cabinetAlertSection.classList.add("hidden");
    }

    if (cabinetGridSection) {
      cabinetGridSection.classList.add("hidden");
    }

    if (cabinetResultsSection) {
      cabinetResultsSection.classList.add("hidden");
    }

    if (openProfileBtn) {
      openProfileBtn.classList.add("hidden");
    }

    renderRegistrations(adminRegistrationsList);
  }
}

if (userMenuToggle && cabinetUserMenu) {
  userMenuToggle.addEventListener("click", function () {
    cabinetUserMenu.classList.toggle("open");
  });

  document.addEventListener("click", function (event) {
    if (!cabinetUserMenu.contains(event.target)) {
      cabinetUserMenu.classList.remove("open");
    }
  });
}

function openModal(modal) {
  if (modal) {
    modal.classList.add("show");
  }
}

function closeModal(modal) {
  if (modal) {
    modal.classList.remove("show");
  }
}

if (openProfileBtn) {
  openProfileBtn.addEventListener("click", function () {
    if (cabinetUserMenu) {
      cabinetUserMenu.classList.remove("open");
    }

    if (profileName) {
      profileName.textContent = sessionStorage.getItem("cabinetName") || localStorage.getItem("registeredName") || "Foydalanuvchi";
    }

    if (profilePhone) {
      profilePhone.textContent = sessionStorage.getItem("cabinetPhone") || localStorage.getItem("registeredPhone") || "Telefon topilmadi";
    }

    if (profileLogin) {
      profileLogin.textContent = localStorage.getItem("registeredLogin") || "Login topilmadi";
    }

    openModal(profileModal);
  });
}

if (openPasswordBtn) {
  openPasswordBtn.addEventListener("click", function () {
    if (cabinetUserMenu) {
      cabinetUserMenu.classList.remove("open");
    }

    openModal(passwordModal);
  });
}

if (profileClose) {
  profileClose.addEventListener("click", function () {
    closeModal(profileModal);
  });
}

if (passwordClose) {
  passwordClose.addEventListener("click", function () {
    closeModal(passwordModal);
  });
}

if (profileModal) {
  profileModal.addEventListener("click", function (event) {
    if (event.target === profileModal) {
      closeModal(profileModal);
    }
  });
}

if (passwordModal) {
  passwordModal.addEventListener("click", function (event) {
    if (event.target === passwordModal) {
      closeModal(passwordModal);
    }
  });
}

if (adminAddStudentBtn) {
  adminAddStudentBtn.addEventListener("click", function () {
    if (adminStudentCreatedHint) {
      adminStudentCreatedHint.classList.add("hidden");
      adminStudentCreatedHint.textContent = "";
    }

    if (adminStudentForm) {
      adminStudentForm.reset();
    }

    openModal(adminStudentModal);
  });
}

if (adminStudentClose) {
  adminStudentClose.addEventListener("click", function () {
    closeModal(adminStudentModal);
  });
}

if (adminStudentModal) {
  adminStudentModal.addEventListener("click", function (event) {
    if (event.target === adminStudentModal) {
      closeModal(adminStudentModal);
    }
  });
}

if (passwordForm) {
  passwordForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var currentPassword = document.getElementById("currentPassword");
    var newPassword = document.getElementById("newPassword");
    var savedPassword = localStorage.getItem("registeredPassword");
    var currentValue = currentPassword.value.trim();
    var newValue = newPassword.value.trim();
    var registrations = getRegistrations();
    var activeLogin = localStorage.getItem("registeredLogin");

    if (currentValue !== savedPassword) {
      showToast("Hozirgi parol noto'g'ri");
      return;
    }

    if (newValue.length < 4) {
      showToast("Yangi parol kamida 4 ta belgi bo'lsin");
      return;
    }

    localStorage.setItem("registeredPassword", newValue);

    if (sessionStorage.getItem("isAdmin") === "true") {
      var currentAdmin = getSavedAdmin();

      currentAdmin.password = newValue;
      saveAdminCredentials(currentAdmin);
      showToast("Admin paroli yangilandi");
      passwordForm.reset();
      closeModal(passwordModal);
      return;
    }

    for (var i = 0; i < registrations.length; i++) {
      if (registrations[i].login === activeLogin) {
        registrations[i].password = newValue;
      }
    }

    saveRegistrations(registrations);
    showToast("Parol yangilandi");
    passwordForm.reset();
    closeModal(passwordModal);
  });
}

if (adminStudentForm) {
  adminStudentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var nameField = document.getElementById("adminStudentName");
    var groupField = document.getElementById("adminStudentGroup");
    var groupNumberField = document.getElementById("adminStudentGroupNumber");
    var nameValue = nameField.value.trim();
    var groupValue = groupField.value.trim();
    var groupNumberValue = groupNumberField.value.trim();
    var managedStudents = getManagedStudents();
    var generatedId = getNextStudentId();
    var generatedLogin = getNextStudentLogin();
    var generatedPassword = "123456";
    var newStudent = {
      id: generatedId,
      name: nameValue,
      fullName: nameValue,
      subject: groupValue,
      group: groupValue,
      groupNumber: groupNumberValue,
      login: generatedLogin,
      password: generatedPassword
    };

    if (nameValue === "" || groupValue === "" || groupNumberValue === "") {
      showToast("Ism, guruh va gruppa nomerini kiriting");
      return;
    }

    managedStudents.push(newStudent);
    saveManagedStudents(managedStudents);

    if (adminStudentCreatedHint) {
      adminStudentCreatedHint.textContent = "Login: " + generatedLogin + " | Parol: " + generatedPassword;
      adminStudentCreatedHint.classList.remove("hidden");
    }

    renderStudentCards();
    showToast("O'quvchi qo'shildi");
    adminStudentForm.reset();
  });
}

if (adminRegistrationsList) {
  adminRegistrationsList.addEventListener("click", function (event) {
    var deleteButton = event.target.closest(".registration-delete-btn");

    if (!deleteButton) {
      return;
    }

    var index = parseInt(deleteButton.getAttribute("data-registration-index"), 10);

    if (isNaN(index)) {
      return;
    }

    deleteRegistration(index);
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    if (cabinetUserMenu) {
      cabinetUserMenu.classList.remove("open");
    }

    sessionStorage.removeItem("cabinetName");
    sessionStorage.removeItem("cabinetPhone");
    sessionStorage.removeItem("isAdmin");
    window.location.href = "index.html";
  });
}

loadStudentsFromDatabase().then(function () {
  renderStudentCards();
});
