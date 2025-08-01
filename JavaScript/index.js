$(document).ready(function () {
  $(".home i").click(function (e) {
    e.preventDefault();
    window.scroll({
      top: 950,
    });
  });

  function handleCounterClick(selector) {
    var count = 0;
    $(selector).click(function () {
      count += 1;
      $(this).find("h6 span").text(count);
      if (count == 33) {
        count = 0;
      }
    });
  }

  var selectors = [
    ".sabeeh .colONE .child1",
    ".sabeeh .colONE .child2",
    ".sabeeh .colONE .child3",
    ".sabeeh .colTwo .child1",
    ".sabeeh .colTwo .child2",
    ".sabeeh .colTwo .child3",
    ".sabeeh .colThree .child1",
    ".sabeeh .colThree .child2",
    ".sabeeh .colThree .child3",
    ".sabeeh .colFour .child1",
    ".sabeeh .colFour .child2",
    ".sabeeh .colFour .child3",
  ];

  selectors.forEach(function (selector) {
    handleCounterClick(selector);
  });
});
