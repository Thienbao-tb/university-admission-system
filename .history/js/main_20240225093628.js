/*  ---------------------------------------------------
    Template Name: Manup
    Description: Manup Event HTML Template
    Author: Colorlib
    Author URI: http://colorlib.com
    Version: 1.0
    Created: Colorlib
---------------------------------------------------------  */

"use strict";

(function ($) {
  /*------------------
        Preloader
    --------------------*/
  $(window).on("load", function () {
    $(".loader").fadeOut();
    $("#preloder").delay(200).fadeOut("slow");
  });

  /*------------------
        Background Set
    --------------------*/
  $(".set-bg").each(function () {
    var bg = $(this).data("setbg");
    $(this).css("background-image", "url(" + bg + ")");
  });

  /*------------------
		Navigation
	--------------------*/
  $(".mobile-menu").slicknav({
    prependTo: "#mobile-menu-wrap",
    allowParentLinks: true,
  });

  /*------------------------
		Partner Slider
    ----------------------- */
  $(".partner-logo").owlCarousel({
    items: 6,
    dots: false,
    autoplay: true,
    loop: true,
    smartSpeed: 1200,
    margin: 116,
    responsive: {
      320: {
        items: 2,
      },
      480: {
        items: 3,
      },
      768: {
        items: 4,
      },
      992: {
        items: 5,
      },
      1200: {
        items: 6,
      },
    },
  });

  /*------------------------
		Testimonial Slider
    ----------------------- */
  $(".testimonial-slider").owlCarousel({
    items: 2,
    dots: false,
    autoplay: false,
    loop: true,
    smartSpeed: 1200,
    nav: true,
    navText: [
      "<span class='fa fa-angle-left'></span>",
      "<span class='fa fa-angle-right'></span>",
    ],
    responsive: {
      320: {
        items: 1,
      },
      768: {
        items: 2,
      },
    },
  });

  /*------------------
        Magnific Popup
    --------------------*/
  $(".video-popup").magnificPopup({
    type: "iframe",
  });

  /*------------------
        CountDown
    --------------------*/
  // For demo preview
  var today = new Date();
  var dd = String(today.getDate()).padStart(2, "0");
  var mm = String(today.getMonth() + 1).padStart(2, "0"); //January is 0!
  var yyyy = today.getFullYear();

  if (mm == 12) {
    mm = "01";
    yyyy = yyyy + 1;
  } else {
    mm = parseInt(mm) + 1;
    mm = String(mm).padStart(2, "0");
  }
  var timerdate = mm + "/" + dd + "/" + yyyy;
  // For demo preview end

  // Use this for real timer date
  /*  var timerdate = "2020/01/01"; */

  $("#countdown").countdown(timerdate, function (event) {
    $(this).html(
      event.strftime(
        "<div class='cd-item'><span>%D</span> <p>Days</p> </div>" +
          "<div class='cd-item'><span>%H</span> <p>Hrs</p> </div>" +
          "<div class='cd-item'><span>%M</span> <p>Mins</p> </div>" +
          "<div class='cd-item'><span>%S</span> <p>Secs</p> </div>"
      )
    );
  });
})(jQuery);

/*---------------------
  scroll-up
-----------------------*/
// Get the button
let mybutton = document.getElementById("btn-back-to-top");

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function () {
  scrollFunction();
};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

// When the user clicks on the button, scroll to the top of the document
mybutton.addEventListener("click", backToTop);

function backToTop() {
  scrollToTop(1000); // Đặt thời gian cuộn là 1000 miligiây (1 giây)
}

// Hàm cuộn trơn tru
function scrollToTop(duration) {
  const start = window.scrollY;
  const startTime = performance.now();

  function scrollStep(timestamp) {
    const currentTime = timestamp || performance.now();
    const elapsed = currentTime - startTime;

    window.scrollTo(0, easeInOut(elapsed, start, -start, duration));

    if (elapsed < duration) {
      requestAnimationFrame(scrollStep);
    }
  }

  function easeInOut(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return (c / 2) * t * t + b;
    t--;
    return (-c / 2) * (t * (t - 2) - 1) + b;
  }

  requestAnimationFrame(scrollStep);
}


/* Slider */


// Thêm Trường Trung học phổ thông trang thông tin  cá nhân

const add_school_10 = document.getElementById('add_school_10');
const school_10 = document.getElementById('school_10');
let idCounter_10 = 1000;

// Chuỗi HTML mới bạn muốn thêm
add_school_10.addEventListener('click', function() {
    idCounter_10++
    // Chuỗi HTML mới bạn muốn thêm
    var htmlString = '<div class="card-body" style="padding: 0;" id="' + idCounter_10 + '">' +
        '<div class="row" style="align-items: center;">' +
        '<div class="col-md-3 col-12" style="display: flex; align-items: center; justify-content: space-between;">' +
        '<div class="form-group row form-group-container" style="width: 100%;">' +
        '<label for="id_khttprovince_user3" class="col-sm-4 col-form-label col-form-label-text" style="padding-bottom: 0px; flex: 1;">' +
        '<i class="fa-solid fa-trash  delArea" id="delete_school_10" onclick="deleteHtmlString(\'' + idCounter_10 + '\')" style="color: red; margin-right: 2px; cursor: pointer;" id_area="0" id_del="1001"></i> Tỉnh/TP</label>' +
        '<div class="col-sm-8">' +
        '<select class="province3 form-control select_all" id="" style="width: 100%; height:30px; flex: 2;">' +
        '<option value="">1</option>' +
        '<option value="">2</option>' +
        '</select>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="col-md-6 col-12">' +
        '<div class="form-group row" style="">' +
        '<label for="inputEmail3" class="col-sm-3 col-form-label " style="padding-bottom: 0px ">Trường THPT:<sup id="v_province_school_10_1s" style="padding: 0;color:#17a2b8"></sup>' +
        '</label>' +
        '<div class="col-sm-9">' +
        '<select class="school school_new province_school_10_1s select2-hidden-accessible select_all" id="" style="width: 100%;">' +

        '</select>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="col-md-3 col-12">' +
        '<div class="form-group row align-items-center" style="margin-bottom: 3px">' +
        '<label for="inputEmail3" class="col-sm-7 col-form-label" style="padding-bottom: 0px">Thời gian học (tháng):</label>' +
        '<div class="col-sm-5">' +
        '<input type="text" class="form-control time time_10" id="province_school_10_1stime" style="height:30px" value="">' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>';

    // Thêm chuỗi HTML vào cuối container
    school_10.insertAdjacentHTML('beforeend', htmlString);
});
const add_school_11 = document.getElementById('add_school_11');
const school_11 = document.getElementById('school_11');
let idCounter_11 = 1000;

// Chuỗi HTML mới bạn muốn thêm
add_school_11.addEventListener('click', function() {
    idCounter_11++
    // Chuỗi HTML mới bạn muốn thêm
    var htmlString = '<div class="card-body" style="padding: 0;" id="' + idCounter_11 + '">' +
        '<div class="row" style="align-items: center;">' +
        '<div class="col-md-3 col-12" style="display: flex; align-items: center; justify-content: space-between;">' +
        '<div class="form-group row form-group-container" style="width: 100%;">' +
        '<label for="id_khttprovince_user3" class="col-sm-4 col-form-label col-form-label-text" style="padding-bottom: 0px; flex: 1;">' +
        '<i class="fa-solid fa-trash  delArea" id="delete_school_10" onclick="deleteHtmlString(\'' + idCounter_11 + '\')" style="color: red; margin-right: 2px; cursor: pointer;" id_area="0" id_del="1001"></i> Tỉnh/TP</label>' +
        '<div class="col-sm-8">' +
        '<select class="province3 form-control select_all" id="" style="width: 100%; height:30px; flex: 2;">' +
        '<option value="">1</option>' +
        '<option value="">2</option>' +
        '</select>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="col-md-6 col-12">' +
        '<div class="form-group row" style="">' +
        '<label for="inputEmail3" class="col-sm-3 col-form-label " style="padding-bottom: 0px ">Trường THPT:<sup id="v_province_school_10_1s" style="padding: 0;color:#17a2b8"></sup>' +
        '</label>' +
        '<div class="col-sm-9">' +
        '<select class="school school_new province_school_10_1s select2-hidden-accessible select_all" id="" style="width: 100%;">' +

        '</select>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="col-md-3 col-12">' +
        '<div class="form-group row align-items-center" style="margin-bottom: 3px">' +
        '<label for="inputEmail3" class="col-sm-7 col-form-label" style="padding-bottom: 0px">Thời gian học (tháng):</label>' +
        '<div class="col-sm-5">' +
        '<input type="text" class="form-control time time_10" id="province_school_10_1stime" style="height:30px" value="">' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>';

    // Thêm chuỗi HTML vào cuối container
    school_11.insertAdjacentHTML('beforeend', htmlString);
});

const add_school_12 = document.getElementById('add_school_12');
const school_12 = document.getElementById('school_12');
let idCounter_12 = 1000;

// Chuỗi HTML mới bạn muốn thêm
add_school_12.addEventListener('click', function() {
    idCounter_11++
    // Chuỗi HTML mới bạn muốn thêm
    var htmlString = '<div class="card-body" style="padding: 0;" id="' + idCounter_12 + '">' +
        '<div class="row" style="align-items: center;">' +
        '<div class="col-md-3 col-12" style="display: flex; align-items: center; justify-content: space-between;">' +
        '<div class="form-group row form-group-container" style="width: 100%;">' +
        '<label for="id_khttprovince_user3" class="col-sm-4 col-form-label col-form-label-text" style="padding-bottom: 0px; flex: 1;">' +
        '<i class="fa-solid fa-trash  delArea" id="delete_school_10" onclick="deleteHtmlString(\'' + idCounter_12 + '\')" style="color: red; margin-right: 2px; cursor: pointer;" id_area="0" id_del="1001"></i> Tỉnh/TP</label>' +
        '<div class="col-sm-8">' +
        '<select class="province3 form-control select_all" id="" style="width: 100%; height:30px; flex: 2;">' +
        '<option value="">1</option>' +
        '<option value="">2</option>' +
        '</select>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="col-md-6 col-12">' +
        '<div class="form-group row" style="">' +
        '<label for="inputEmail3" class="col-sm-3 col-form-label " style="padding-bottom: 0px ">Trường THPT:<sup id="v_province_school_10_1s" style="padding: 0;color:#17a2b8"></sup>' +
        '</label>' +
        '<div class="col-sm-9">' +
        '<select class="school school_new province_school_10_1s select2-hidden-accessible select_all" id="" style="width: 100%;">' +

        '</select>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="col-md-3 col-12">' +
        '<div class="form-group row align-items-center" style="margin-bottom: 3px">' +
        '<label for="inputEmail3" class="col-sm-7 col-form-label" style="padding-bottom: 0px">Thời gian học (tháng):</label>' +
        '<div class="col-sm-5">' +
        '<input type="text" class="form-control time time_10" id="province_school_10_1stime" style="height:30px" value="">' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>';

    // Thêm chuỗi HTML vào cuối container
    school_12.insertAdjacentHTML('beforeend', htmlString);
});

// Hàm xóa chuỗi HTML
function deleteHtmlString(id) {
    var element = document.getElementById(id);
    element.parentNode.removeChild(element);
}




    
      