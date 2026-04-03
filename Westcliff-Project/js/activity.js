$(document).ready(function () {

  // 找到 tbody 裡所有 td，排除 "Not Available" 的格子
  $("tbody td").each(function () {
    if ($(this).text().trim() !== "Not Available") {
      $(this).addClass("selectable");
    }
  });

  // 點擊 selectable 的格子 toggle 選取狀態
  $("tbody td.selectable").on("click", function () {
    $(this).toggleClass("selected");
  });

});