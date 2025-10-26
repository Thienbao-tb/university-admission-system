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
document.addEventListener('DOMContentLoaded', function () {
  var slider = tour('.slider').apply({
      "startCycle": false, // Tắt chế độ tự chuyển đổi
      "showArrows": true, // Hiển thị các nút điều khiển trái/phải
      "returnAPI": false // Không trả về API
  });
});

"use strict";
(function (window) {	
  function tour(selector) {
      if (!(this instanceof tour)) return new tour(selector);
      if (selector.nodeType == 1 || selector == window.document || selector == window) {
          this.push(selector);
          return;
      }
      var arr = document.querySelectorAll(selector);
      arr.forEach(function (ele) {
          this.push(ele);
      }.bind(this));
      return;
  }
  window.tour = tour;
  return;
})(window);

var fn = tour.prototype = [];
fn.extend = function (prop) {
  if (prop && typeof prop == "object") {
      for (var value in prop) {
          if (prop.hasOwnProperty(value)) {
              this.default[value] = prop[value];
          }
      }
  }
  return;
};
fn.liveEvent = function(){
  var args        =null,
      eventType   =null,
      parent      =null,
      child       =null,
      callback    =null,
      children    =null;

  args = Array.prototype.slice.call(arguments);
  if(typeof args[0] != "string" || typeof args[1] != "object"){
      throw new Error("Arguments in liveEvent is invalid");
  }
  if(typeof args[2] == "string"){
      child       = args[2];
  }else if(typeof args[2] == "function"){
      callback    = args[2];
  }
  if(typeof args[3] == "function"){
      callback    = args[3];
  }
  eventType       = args[0];
  if(args[1].nodeType == 1){
      parent      = [args[1]];
  }else{
      parent      = args[1];
  }
  for(var i=0; i < parent.length; i++){
      parent[i].addEventListener(eventType, function(e){
          var target      = e.target || e.srcElement;
          if(child != null){
              var id          = target.nodeName.toLowerCase(),
                  children    = parent[i-1].querySelectorAll(id),
                  index       = Array.prototype.indexOf.call(children, target);

              if(id == child){
                  callback(target, index, children);
                  return;
              }
          }else{
              callback(target);
              return;
          }
      }, false);
  }
  return;
};
fn.currPos = 0;
fn.oldPos = 0;
fn.cycle = false;
fn.loop = null;
fn.underAnimate = true;
fn.render = function(){
  this.indicators[this.oldPos].classList.remove('active');
  this.indicators[this.currPos].classList.add('active');
  var prevItem = this.items[this.oldPos];
  var currItem = this.items[this.currPos];
  if (this.slideToRight){
      prevItem.classList.add('prevright'+this.default.slideEffect);
      currItem.classList.add('nextright'+this.default.slideEffect);
      window.setTimeout(function(){
          prevItem.classList.remove('active');
          currItem.classList.add('active');
      }.bind(this), 20);
      window.setTimeout(function(){
          prevItem.classList.remove('prevright'+this.default.slideEffect);
          currItem.classList.remove('nextright'+this.default.slideEffect);
          this.underAnimate = true;
      }.bind(this), 600)
  }else{
      prevItem.classList.add('prevleft'+this.default.slideEffect);
      currItem.classList.add('nextleft'+this.default.slideEffect)
      window.setTimeout(function(){
          prevItem.classList.remove('active');
          currItem.classList.add('active');
      }.bind(this), 20);
      window.setTimeout(function(){
          prevItem.classList.remove('prevleft'+this.default.slideEffect);
          currItem.classList.remove('nextleft'+this.default.slideEffect);
          this.underAnimate = true;
      }.bind(this), 600);		
  }
  return;
};
fn.iteration = window.setInterval.bind(window);
fn.clearIteration = window.clearInterval.bind(window);
fn.stopIteration = function () {
  if (this.cycle && this.loop != null) {
      this.clearIteration(this.loop);
      this.cycle = false;
      this.loop = null;
      this.timeLine.classList.remove('animate');
  }
  return;
};
fn.startIteration = function () {
  if (!this.cycle && this.loop == null) {
      this.timeLine.classList.add('animate');
      this.cycle = true;
      this.loop = this.iteration(function () {
          this.to();
      }.bind(this), this.default.delay);
  }
  return;
};
fn.to = function () {
  var next = this.currPos;
  this.oldPos = this.currPos;
  if (this.currPos < this.items.length - 1) {
      this.currPos++;
  } else {
      this.currPos = 0;
  }
  this.slideToRight = true;
  this.render();
  return;
};
fn.prev = function () {
  var prev = this.currPos;
  this.oldPos = this.currPos;
  if (this.currPos == 0) {
      this.currPos = this.items.length - 1;
  } else {
      this.currPos--;
  }
  this.slideToRight = false;
  this.render();
  return;
};
fn.play = function () {
  this.stopIteration();
  this.startIteration();
  return;
};
fn.stop = function () {
  this.stopIteration();
  return;
};
fn.apply = function (option) {
  this.forEach(function (ele) {
      var tourInner = ele.querySelector('.tour-inner'),
          tourControl = ele.querySelectorAll('.tour-control'),
          item = tourInner.querySelectorAll('.item'),
          indicators = ele.querySelectorAll('.tour-indicators li');
      if (!item[0].classList.contains('active')) {
          item[0].classList.add('active');
      }
      this.underAnimate = true;
      this.cycle = false;
      this.currPos = 0;
      this.oldPos = 0;
      this.slideToRight = true;
      this.default = {
          "startCycle": false,
          "slideEffect": "slide",
          "showArrows": true,
          "returnAPI": false,
          "delay": 4000
      }
      this.extend(option);
      this.items = item;
      this.indicators = indicators;
      this.timeLine = tourInner;
      if(this.default.showArrows){
          tourControl[0].addEventListener('click', function(){
              if(!this.underAnimate){
                  return;
              }
              this.underAnimate = false;
              this.stopIteration();
              this.prev();
          }.bind(this));
          tourControl[1].addEventListener('click', function(){
              if(!this.underAnimate){
                  return;
              }
              this.underAnimate = false;
              this.stopIteration();
              this.to();
          }.bind(this));
      }
      for(var i=0; i < this.indicators.length; i++){
          this.indicators[i].addEventListener('click', function(e){
              var target = e.target || e.srcElement;
              var id = target.nodeName.toLowerCase();
              if(id == "li"){
                  this.oldPos = this.currPos;
                  this.currPos = Array.prototype.indexOf.call(this.indicators, target);
                  if(this.currPos > this.oldPos){
                      this.slideToRight = true;
                  }else{
                      this.slideToRight = false;
                  }
                  this.render();
              }
              return;
          }.bind(this));
      }
      if(this.default.startCycle){
          this.play();
      }
  }.bind(this));
  if(this.default.returnAPI){
      return {
          "play": this.play,
          "stop": this.stop
      }
  }
  return this;
}

/* Hiển thị thông báo */
document.addEventListener("DOMContentLoaded", function () {
  var alertBox  = document.querySelectorAll(".btn");

  // Lặp qua từng button và thêm sự kiện click
  alertBox .forEach(function (button) {
    button.addEventListener("click", function () {
      Swal.fire({
        title: "Đã xảy ra lỗi!!!",
        text: "Vui lòng nhập đầy đủ thông tin theo yêu cầu",
        icon: "success",
      });
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  var alertBox  = document.querySelectorAll(".btn");

  // Lặp qua từng button và thêm sự kiện click
  alertBox .forEach(function (button) {
    button.addEventListener("click", function () {
      Swal.fire({
        title: "Đã xảy ra lỗi!!!",
        text: "Vui lòng nhập đầy đủ thông tin theo yêu cầu",
        icon: "warning",
      });
    });
  });
});

/* document.addEventListener("DOMContentLoaded", function () {
  var alertBox  = document.querySelectorAll(".btn");

  // Lặp qua từng button và thêm sự kiện click
  alertBox .forEach(function (button) {
    button.addEventListener("click", function () {
      Swal.fire({
        title: "Đã xảy ra lỗi!!!",
        text: "Vui lòng nhập đầy đủ thông tin theo yêu cầu",
        icon: "warning",
      });
    });
  });
}); */

// Thêm Trường Trung học phổ thông trang thông tin  cá nhân

const add_school_10 = document.getElementById('add_school_10');
const school_10 = document.getElementById('school_10');
let idCounter_10 = 1000;

// Chuỗi HTML mới bạn muốn thêm

if(add_school_10 && school_10) {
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
            '<select class="province3 form-control select_school_10' + idCounter_10 +'" id="" style="width: 100%; height:30px; flex: 2;">' +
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
            '<select class="school school_new  select_school_10' + idCounter_10 +'" id="" style="width: 100%;">' +
    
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
            const select_id = 'select_school_10' + idCounter_10;
        // Thêm chuỗi HTML vào cuối container
        school_10.insertAdjacentHTML('beforeend', htmlString);
        var selects = document.querySelectorAll('.' + select_id);
        selects.forEach(function(select) {
            $(select).select2();
        });
    });
}

const add_school_11 = document.getElementById('add_school_11');
const school_11 = document.getElementById('school_11');
let idCounter_11 = 1000;

// Chuỗi HTML mới bạn muốn thêm
if(add_school_11 && school_11) {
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
            '<select class="province3 form-control select_school_11' + idCounter_11 +'" id="" style="width: 100%; height:30px; flex: 2;">' +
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
            '<select class="school school_new select_school_11' + idCounter_11 +'" id="" style="width: 100%;">' +
    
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
            const select_id_11 = 'select_school_11' + idCounter_11;
        // Thêm chuỗi HTML vào cuối container
        school_11.insertAdjacentHTML('beforeend', htmlString);

        var selects = document.querySelectorAll('.' + select_id_11);
        selects.forEach(function(select) {
            $(select).select2();
        });
    });
}

const add_school_12 = document.getElementById('add_school_12');
const school_12 = document.getElementById('school_12');
let idCounter_12 = 1000;

// Chuỗi HTML mới bạn muốn thêm
if(add_school_12 && school_12) {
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
            '<select class="province3 form-control select_school_12' + idCounter_12 +'" id="" style="width: 100%; height:30px; flex: 2;">' +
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
            '<select class="school school_new province_school_10_1s select_school_12' + idCounter_12 +'" id="" style="width: 100%;">' +
    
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
            const select_id_12 = 'select_school_12' + idCounter_12;
        
        // Thêm chuỗi HTML vào cuối container
        school_12.insertAdjacentHTML('beforeend', htmlString);
        var selects = document.querySelectorAll('.' + select_id_12);
        selects.forEach(function(select) {
            $(select).select2();
        });
        
    });
}



// Thêm Đăng ký nguyện vọng  -- admission_requirements
    
const add_wish = document.getElementById('add_wish');
const load_wish = document.getElementById('load_wish');

let idCounter_wish = 1000;
let numberOfAdds = 0; // Số lần đã thêm chuỗi HTML
let allowAdd = true; // Biến boolean cho phép thêm

// Lắng nghe sự kiện click trên nút 'add_wish'
if (add_wish && load_wish) {
    add_wish.addEventListener('click', function() {
        if (allowAdd && numberOfAdds < 3) { // Kiểm tra điều kiện cho phép thêm
            numberOfAdds++; // Tăng số lần thêm
            if (numberOfAdds >= 3) {
                allowAdd = false; // Nếu đã thêm đủ 3 lần, không cho phép thêm nữa
            }
            
            // Chuỗi HTML mới bạn muốn thêm
            var htmlString = '<div id=" wish' + idCounter_wish + '">' +
                    '<div class="row save_wish" id="0" data-year="2023" data-batch="1">' +
                      '<div class="form-group-pd col-md-2 col-sm-4 col-12">' +
                        '<div class="form-group row form-group-container" style="margin-bottom: 3px">' +
                          '<label for="inputEmail3" class="form-group-pd col-sm-6 col-form-label">' +
                            '<i class="fa-solid fa-trash" onclick="deleteHtmlString( \' wish' + idCounter_wish + '\')" style="color: red ; cursor:pointer" id="del_wish"></i>' +
                            '&nbsp;&nbsp;Thứ tự:' +
                          '</label>' +
                          '<div class="col-sm-6 pl-0">' +
                            '<input type="text" class="form-control number_wish" id="number_wish" style="height: 30px" value=""/>' +
                          '</div>' +
                        '</div>' +
                      '</div>' +
                      '<div class="form-group-pd col-md-4 col-sm-8 col-12">' +
                        '<div class="form-group row form-group-container" style="margin-bottom: 3px">' +
                          '<label for="inputEmail3" class="col-sm-3 col-form-label" style="padding-bottom: 0px">Phương thức:</label>' +
                          '<div class="col-sm-9 pl-0">' +
                            '<select class="select_wish method_wish   select_wish_id' + idCounter_wish +'" data-id="1000" id="" style="width: 100%">' +
                              '<option value="1">Xét kết quả học tập cấp THPT</option>' +
                              '<option value="2">Xét kết quả thi THPT 2023</option>' +
                              '<option value="3">Sử dụng kết quả kì thì ĐGNL của Đại học Quốc gia HCM</option>' +
                              '<option value="0">Chọn Phương thức xét tuyển</option>' +
                            '</select>' +
                          '</div>' +
                        '</div>' +
                      '</div>' +
            
                      '<div class="form-group-pd col-md-6 col-sm-12 col-12">' +
                        '<div class="form-group row form-group-container" style="margin-bottom: 3px">' +
                          '<label for="inputEmail3" class="col-sm-2 col-form-label" style="padding-bottom: 0px">Ngành:</label>' +
                          '<div class="col-sm-10 pl-0">' +
                            '<select class="select_wish major_wish  select_wish_id' + idCounter_wish +'" data-id="1000" id="" style="width: 100%">' +
                              '<option value="">ádfasdf</option>' +
                            '</select>' +
                          '</div>' +
                        '</div>' +
                      '</div>' +
                      
                      '<div class="form-group-pd col-md-2 col-sm-6 col-12">' +
                        '<div class="form-group row form-group-container" style="margin-bottom: 3px">' +
                          '<label for="inputEmail3" class="form-group-pd col-sm-6 col-form-label" style="padding-bottom: 0px">Ngưỡng:</label>' +
                          '<div class="col-sm-6 pl-0">' +
                            '<input type="text" class="form-control min_wish" data-id="1000" id="min_wish1000" style="height: 30px; background-color: inherit" disabled="" value=""/>' +
                          '</div>' +
                        '</div>' +
                      '</div>' +
                      
                      '<div class="form-group-pd col-md-4 col-sm-6 col-12">' +
                        '<div class="form-group row form-group-container" style="margin-bottom: 3px">' +
                          '<label for="inputEmail3" class="col-sm-3 col-form-label" style="padding-bottom: 0px">Tổ hợp:</label>' +
                          '<div class="col-sm-9 pl-0">' +
                            '<select class="select_wish group_wish  select_wish_id' + idCounter_wish +'"  style="width: 100%"></select>' +
                          '</div>' +
                        '</div>' +
                      '</div>' +
                      
                      '<div class="form-group-pd col-md-2 col-sm-6 col-12">' +
                        '<div class="form-group row form-group-container" style="margin-bottom: 3px">' +
                          '<label for="inputEmail3" class="col-sm-6 col-form-label" style="padding-bottom: 0px">Điểm tổ hợp:</label>' +
                          '<div class="col-sm-6 pl-0">' +
                            '<input type="text" class="form-control mark_group_wish" id="mark_group_wish1000" data-id="1000" style="height: 30px; background-color: inherit" disabled="" value=""/>' +
                          '</div>' +
                        '</div>' +
                      '</div>' +
                      
                      '<div class="form-group-pd col-md-2 col-sm-6 col-12">' +
                        '<div class="form-group row form-group-container" style="margin-bottom: 3px">' +
                          '<label for="inputEmail3" class="col-sm-6 col-form-label" style="padding-bottom: 0px">Điểm ưu tiên:</label>' +
                          '<div class="col-sm-6 pl-0">' +
                            '<input type="text" class="form-control area_mark_check" id="prio_wish1000" data-id="1000" style="height: 30px; background-color: inherit" disabled="" value=""/>' +
                          '</div>' +
                        '</div>' +
                      '</div>' +
                      
                      '<div class="form-group-pd col-md-2 col-sm-6 col-12">' +
                        '<div class="form-group row form-group-container" style="margin-bottom: 3px">' +
                          '<label for="inputEmail3" class="col-sm-5 col-form-label" style="padding-bottom: 0px">Tổng điểm:</label>' +
                          '<div class="col-sm-7 pl-0">' +
                            '<input type="text" class="form-control mark_wish" data-id="1000" id="mark_wish1000" style="height: 30px; background-color: inherit" disabled="" value=""/>' +
                          '</div>' +
                        '</div>' +
                      '</div>' +
                      
                    '</div>' +
                    '<div class="card-header" style="padding: 0; margin-left: 10px; margin-bottom: 3px"></div>' +
                  '</div>';

            const select_wish_id = 'select_wish_id' + idCounter_wish;

            // Thêm chuỗi HTML vào cuối container
            load_wish.insertAdjacentHTML('beforeend', htmlString);

            var selects = document.querySelectorAll('.' + select_wish_id);
            selects.forEach(function(select) {
                $(select).select2();
            });
        }
    });
}

function deleteHtmlString(id) {
    var element = document.getElementById(id);
    element.parentNode.removeChild(element);
    numberOfAdds--; // Giảm số lần thêm khi xóa
    if (numberOfAdds < 3) {
        allowAdd = true; // Cho phép thêm lại khi số lần thêm ít hơn 3
    }
}