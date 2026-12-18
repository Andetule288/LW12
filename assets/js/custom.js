document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  if (!form) {
    return;
  }

  const firstNameInput = document.getElementById("firstName");
  const lastNameInput = document.getElementById("lastName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const addressInput = document.getElementById("address");
  const ratingDesignInput = document.getElementById("ratingDesign");
  const ratingUsabilityInput = document.getElementById("ratingUsability");
  const ratingContentInput = document.getElementById("ratingContent");
  const submitBtn = document.getElementById("submitBtn");
  const clearBtn = document.getElementById("clearBtn");
  const formOutput = document.getElementById("formOutput");

  const lettersOnlyRegex = /^[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const lithuanianPhoneRegex = /^\+370 6\d{2} \d{5}$/;

  const touched = {
    firstName: false,
    lastName: false,
    email: false,
    phone: false,
    address: false,
    ratingDesign: false,
    ratingUsability: false,
    ratingContent: false
  };

  function setFieldState(input, errorId, message, showError) {
    const errorEl = document.getElementById(errorId);
    if (message) {
      if (showError) {
        input.classList.add("is-invalid-field");
        input.classList.remove("is-valid-field");
        errorEl.textContent = message;
      } else {
        input.classList.remove("is-invalid-field");
        input.classList.remove("is-valid-field");
        errorEl.textContent = "";
      }
      return false;
    }
    input.classList.remove("is-invalid-field");
    input.classList.add("is-valid-field");
    errorEl.textContent = "";
    return true;
  }

  function validateName(input, errorId, label, showError) {
    const value = input.value.trim();
    if (!value) {
      return setFieldState(input, errorId, label + " is required.", showError);
    }
    if (!lettersOnlyRegex.test(value)) {
      return setFieldState(input, errorId, label + " must contain letters only.", showError);
    }
    return setFieldState(input, errorId, "", showError);
  }

  function validateEmail(showError) {
    const value = emailInput.value.trim();
    if (!value) {
      return setFieldState(emailInput, "emailError", "Email address is required.", showError);
    }
    if (!emailRegex.test(value)) {
      return setFieldState(emailInput, "emailError", "Enter a valid email address.", showError);
    }
    return setFieldState(emailInput, "emailError", "", showError);
  }

  function validateAddress(showError) {
    const value = addressInput.value.trim();
    if (!value) {
      return setFieldState(addressInput, "addressError", "Address is required.", showError);
    }
    return setFieldState(addressInput, "addressError", "", showError);
  }

  function validateRating(input, errorId, showError) {
    const raw = input.value.trim();
    if (!raw) {
      return setFieldState(input, errorId, "Rating is required.", showError);
    }
    const num = Number(raw);
    if (!Number.isFinite(num) || num < 1 || num > 10) {
      return setFieldState(input, errorId, "Enter a value from 1 to 10.", showError);
    }
    return setFieldState(input, errorId, "", showError);
  }

  function formatLithuanianPhone(rawValue) {
    let digits = rawValue.replace(/\D/g, "");
    if (!digits) {
      return "";
    }
    if (digits.startsWith("370")) {
      digits = digits.slice(0, 11);
    } else if (digits.startsWith("86")) {
      digits = ("370" + digits.slice(1)).slice(0, 11);
    } else if (digits.startsWith("6")) {
      digits = ("370" + digits).slice(0, 11);
    } else {
      digits = digits.slice(0, 11);
    }

    let formatted = "+" + digits.slice(0, 3);
    if (digits.length > 3) {
      formatted += " " + digits.slice(3, 6);
    }
    if (digits.length > 6) {
      formatted += " " + digits.slice(6, 11);
    }
    return formatted;
  }

  function validatePhone(showError) {
    const value = phoneInput.value.trim();
    if (!value) {
      return setFieldState(phoneInput, "phoneError", "Phone number is required.", showError);
    }
    if (!lithuanianPhoneRegex.test(value)) {
      return setFieldState(phoneInput, "phoneError", "Use Lithuanian format: +370 6xx xxxxx.", showError);
    }
    return setFieldState(phoneInput, "phoneError", "", showError);
  }

  function updateSubmitState() {
    const isFirstValid = validateName(firstNameInput, "firstNameError", "First name", touched.firstName);
    const isLastValid = validateName(lastNameInput, "lastNameError", "Last name", touched.lastName);
    const isEmailValid = validateEmail(touched.email);
    const isPhoneValid = validatePhone(touched.phone);
    const isAddressValid = validateAddress(touched.address);
    const isDesignValid = validateRating(ratingDesignInput, "ratingDesignError", touched.ratingDesign);
    const isUsabilityValid = validateRating(ratingUsabilityInput, "ratingUsabilityError", touched.ratingUsability);
    const isContentValid = validateRating(ratingContentInput, "ratingContentError", touched.ratingContent);

    submitBtn.disabled = !(
      isFirstValid &&
      isLastValid &&
      isEmailValid &&
      isPhoneValid &&
      isAddressValid &&
      isDesignValid &&
      isUsabilityValid &&
      isContentValid
    );
  }

  firstNameInput.addEventListener("input", function () {
    touched.firstName = true;
    updateSubmitState();
  });

  lastNameInput.addEventListener("input", function () {
    touched.lastName = true;
    updateSubmitState();
  });

  emailInput.addEventListener("input", function () {
    touched.email = true;
    updateSubmitState();
  });

  phoneInput.addEventListener("input", function () {
    touched.phone = true;
    phoneInput.value = formatLithuanianPhone(phoneInput.value);
    updateSubmitState();
  });

  addressInput.addEventListener("input", function () {
    touched.address = true;
    updateSubmitState();
  });

  ratingDesignInput.addEventListener("input", function () {
    touched.ratingDesign = true;
    updateSubmitState();
  });

  ratingUsabilityInput.addEventListener("input", function () {
    touched.ratingUsability = true;
    updateSubmitState();
  });

  ratingContentInput.addEventListener("input", function () {
    touched.ratingContent = true;
    updateSubmitState();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    Object.keys(touched).forEach(function (key) {
      touched[key] = true;
    });
    updateSubmitState();
    if (submitBtn.disabled) {
      return;
    }

    const formData = {
      firstName: firstNameInput.value.trim(),
      lastName: lastNameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      address: addressInput.value.trim(),
      ratingDesign: Number(ratingDesignInput.value),
      ratingUsability: Number(ratingUsabilityInput.value),
      ratingContent: Number(ratingContentInput.value)
    };

    console.log(formData);

    const average = (
      (formData.ratingDesign + formData.ratingUsability + formData.ratingContent) / 3
    ).toFixed(2);

    formOutput.innerHTML = "";

    const heading = document.createElement("h4");
    heading.textContent = "Submitted Contact Data";
    formOutput.appendChild(heading);

    const list = document.createElement("ul");
    list.className = "form-output-list";

    const rows = [
      "First name: " + formData.firstName,
      "Last name: " + formData.lastName,
      "Email: " + formData.email,
      "Phone number: " + formData.phone,
      "Address: " + formData.address,
      "Website Design (1-10): " + formData.ratingDesign,
      "Usability (1-10): " + formData.ratingUsability,
      "Content Quality (1-10): " + formData.ratingContent
    ];

    rows.forEach(function (text) {
      const li = document.createElement("li");
      li.textContent = text;
      list.appendChild(li);
    });

    formOutput.appendChild(list);

    const avgEl = document.createElement("p");
    avgEl.className = "form-output-average";
    avgEl.textContent = formData.firstName + " " + formData.lastName + ": " + average;
    formOutput.appendChild(avgEl);

    formOutput.classList.remove("d-none");
  });

  clearBtn.addEventListener("click", function () {
    form.reset();
    Object.keys(touched).forEach(function (key) {
      touched[key] = false;
    });

    const inputs = form.querySelectorAll(".form-control");
    inputs.forEach(function (input) {
      input.classList.remove("is-invalid-field");
      input.classList.remove("is-valid-field");
    });

    const errors = form.querySelectorAll(".field-error");
    errors.forEach(function (errorEl) {
      errorEl.textContent = "";
    });

    formOutput.innerHTML = "";
    formOutput.classList.add("d-none");
    submitBtn.disabled = true;
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const plannedContainer = document.getElementById("plannedCards");
  const inProgressContainer = document.getElementById("inProgressCards");
  const completedContainer = document.getElementById("completedCards");
  if (!plannedContainer || !inProgressContainer || !completedContainer) {
    return;
  }

  const STORAGE_KEY = "cvCompetencySkillsState";
  const VALID_STATUSES = ["Planned", "In Progress", "Completed"];

  const INITIAL_SKILLS = [
    { id: 1, name: "TypeScript Basics", status: "Planned", xp: 60 },
    { id: 2, name: "REST API Integration", status: "Planned", xp: 70 },
    { id: 3, name: "JavaScript DOM & Events", status: "In Progress", xp: 55 },
    { id: 4, name: "CSS Grid & Animations", status: "In Progress", xp: 45 },
    { id: 5, name: "Semantic HTML5", status: "Completed", xp: 40 },
    { id: 6, name: "Responsive CSS3 & Bootstrap", status: "Completed", xp: 50 },
    { id: 7, name: "Git & GitHub Pages", status: "Completed", xp: 35 }
  ];

  const totalXpEl = document.getElementById("totalXpValue");
  const currentLevelEl = document.getElementById("currentLevelValue");
  const currentRankEl = document.getElementById("currentRankValue");
  const xpProgressMetaEl = document.getElementById("xpProgressMeta");
  const xpProgressTrackEl = document.getElementById("xpProgressTrack");
  const xpProgressFillEl = document.getElementById("xpProgressFill");
  const totalSkillsEl = document.getElementById("totalSkillsValue");
  const completedSkillsEl = document.getElementById("completedSkillsValue");
  const completionRateEl = document.getElementById("completionRateValue");
  const plannedCountEl = document.getElementById("plannedCount");
  const inProgressCountEl = document.getElementById("inProgressCount");
  const completedCountEl = document.getElementById("completedCount");

  function loadSkillsFromStorage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        return INITIAL_SKILLS.map(function (skill) {
          return { id: skill.id, name: skill.name, status: skill.status, xp: skill.xp };
        });
      }
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        return INITIAL_SKILLS.map(function (skill) {
          return { id: skill.id, name: skill.name, status: skill.status, xp: skill.xp };
        });
      }
      return INITIAL_SKILLS.map(function (defaultSkill) {
        const match = parsed.find(function (item) {
          return item && item.id === defaultSkill.id;
        });
        const status = match && VALID_STATUSES.includes(match.status) ? match.status : defaultSkill.status;
        return {
          id: defaultSkill.id,
          name: defaultSkill.name,
          status: status,
          xp: defaultSkill.xp
        };
      });
    } catch (error) {
      return INITIAL_SKILLS.map(function (skill) {
        return { id: skill.id, name: skill.name, status: skill.status, xp: skill.xp };
      });
    }
  }

  function saveSkillsToStorage(skillsList) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(skillsList));
    } catch (error) {
      return;
    }
  }

  let skills = loadSkillsFromStorage();

  function calculateLevelInfo(totalXp) {
    if (totalXp >= 300) {
      return {
        level: 4,
        rank: "Professional",
        percent: 100,
        metaText: "100% (Max Level - " + totalXp + " XP)"
      };
    }
    if (totalXp >= 150) {
      const percent = Math.round(((totalXp - 150) / 150) * 100);
      return {
        level: 3,
        rank: "Specialist",
        percent: percent,
        metaText: percent + "% (" + totalXp + " / 300 XP)"
      };
    }
    if (totalXp >= 50) {
      const percent = Math.round(((totalXp - 50) / 100) * 100);
      return {
        level: 2,
        rank: "Trainee",
        percent: percent,
        metaText: percent + "% (" + totalXp + " / 150 XP)"
      };
    }
    const percent = Math.round((totalXp / 50) * 100);
    return {
      level: 1,
      rank: "Beginner",
      percent: percent,
      metaText: percent + "% (" + totalXp + " / 50 XP)"
    };
  }

  function formatSkillCount(count) {
    return count === 1 ? "1 skill" : count + " skills";
  }

  function getStatusBadgeClass(status) {
    if (status === "Completed") {
      return "status-completed";
    }
    if (status === "In Progress") {
      return "status-progress";
    }
    return "status-planned";
  }

  function createSkillCardElement(skill) {
    const card = document.createElement("article");
    card.className = "skill-card";

    const topRow = document.createElement("div");
    topRow.className = "skill-card-top";

    const nameSpan = document.createElement("span");
    nameSpan.className = "skill-card-name";
    nameSpan.textContent = skill.name;

    const xpSpan = document.createElement("span");
    xpSpan.className = "skill-xp-badge";
    xpSpan.textContent = skill.xp + " XP";

    topRow.appendChild(nameSpan);
    topRow.appendChild(xpSpan);

    const footerRow = document.createElement("div");
    footerRow.className = "skill-card-footer";

    const statusBadge = document.createElement("span");
    statusBadge.className = "skill-status-badge " + getStatusBadgeClass(skill.status);
    statusBadge.textContent = skill.status;

    const select = document.createElement("select");
    select.className = "skill-status-select";
    select.setAttribute("aria-label", "Change status for " + skill.name);

    VALID_STATUSES.forEach(function (statusOption) {
      const option = document.createElement("option");
      option.value = statusOption;
      option.textContent = statusOption;
      if (statusOption === skill.status) {
        option.selected = true;
      }
      select.appendChild(option);
    });

    select.addEventListener("change", function () {
      handleSkillStatusChange(skill.id, select.value);
    });

    footerRow.appendChild(statusBadge);
    footerRow.appendChild(select);

    card.appendChild(topRow);
    card.appendChild(footerRow);

    return card;
  }

  function renderKanbanBoard() {
    plannedContainer.innerHTML = "";
    inProgressContainer.innerHTML = "";
    completedContainer.innerHTML = "";

    let plannedCount = 0;
    let inProgressCount = 0;
    let completedCount = 0;

    skills.forEach(function (skill) {
      const card = createSkillCardElement(skill);
      if (skill.status === "Planned") {
        plannedContainer.appendChild(card);
        plannedCount += 1;
      } else if (skill.status === "In Progress") {
        inProgressContainer.appendChild(card);
        inProgressCount += 1;
      } else if (skill.status === "Completed") {
        completedContainer.appendChild(card);
        completedCount += 1;
      }
    });

    if (plannedCount === 0) {
      const emptyEl = document.createElement("p");
      emptyEl.className = "kanban-empty";
      emptyEl.textContent = "No planned skills";
      plannedContainer.appendChild(emptyEl);
    }
    if (inProgressCount === 0) {
      const emptyEl = document.createElement("p");
      emptyEl.className = "kanban-empty";
      emptyEl.textContent = "No skills in progress";
      inProgressContainer.appendChild(emptyEl);
    }
    if (completedCount === 0) {
      const emptyEl = document.createElement("p");
      emptyEl.className = "kanban-empty";
      emptyEl.textContent = "No completed skills";
      completedContainer.appendChild(emptyEl);
    }

    plannedCountEl.textContent = formatSkillCount(plannedCount);
    inProgressCountEl.textContent = formatSkillCount(inProgressCount);
    completedCountEl.textContent = formatSkillCount(completedCount);
  }

  function updateProgressSummary() {
    const completedSkills = skills.filter(function (skill) {
      return skill.status === "Completed";
    });
    const totalXp = completedSkills.reduce(function (sum, skill) {
      return sum + skill.xp;
    }, 0);

    const levelInfo = calculateLevelInfo(totalXp);

    totalXpEl.textContent = totalXp + " XP";
    currentLevelEl.textContent = "Level " + levelInfo.level;
    currentRankEl.textContent = levelInfo.rank;
    xpProgressMetaEl.textContent = levelInfo.metaText;
    xpProgressFillEl.style.width = levelInfo.percent + "%";
    xpProgressTrackEl.setAttribute("aria-valuenow", String(levelInfo.percent));
  }

  function updateStatistics() {
    const totalSkills = skills.length;
    const completedSkills = skills.filter(function (skill) {
      return skill.status === "Completed";
    }).length;
    const completionRate = totalSkills > 0 ? Math.round((completedSkills / totalSkills) * 100) : 0;

    totalSkillsEl.textContent = String(totalSkills);
    completedSkillsEl.textContent = String(completedSkills);
    completionRateEl.textContent = completionRate + "%";
  }

  function handleSkillStatusChange(skillId, newStatus) {
    if (!VALID_STATUSES.includes(newStatus)) {
      return;
    }
    const targetSkill = skills.find(function (item) {
      return item.id === skillId;
    });
    if (!targetSkill) {
      return;
    }
    targetSkill.status = newStatus;
    saveSkillsToStorage(skills);
    renderModule();
  }

  function renderModule() {
    renderKanbanBoard();
    updateProgressSummary();
    updateStatistics();
  }

  renderModule();
});
