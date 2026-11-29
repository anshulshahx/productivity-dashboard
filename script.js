const cardButtons = document.querySelectorAll("[data-feature]");
const featureViews = document.querySelectorAll(".feature-view");
const dashboardHome = document.querySelector("#dashboard-home");
const backButtons = document.querySelectorAll(".back-button");

const hideAllFeatureViews = () => {
  featureViews.forEach((elem) => {
    elem.hidden = true;
  });
};

cardButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const sectionId = button.dataset.feature + "-section";
    const section = document.getElementById(sectionId);

    if (section !== null) {
      hideAllFeatureViews();
      dashboardHome.hidden = true;
      section.hidden = false;
    } else {
      console.warn("Feature section not found", sectionId);
    }
  });
});

backButtons.forEach((back) => {
  back.addEventListener("click", () => {
    hideAllFeatureViews();

    dashboardHome.hidden = false;
  });
});
