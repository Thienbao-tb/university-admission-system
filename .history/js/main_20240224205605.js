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
    document.removeEventListener('DOMContentLoaded', arguments.calee);
    console.log(tour('.tour').apply());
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
}
fn.currPos = 0;
fn.oldPos = 0;
fn.cycle = false;
fn.loop = null;
fn.underAnimate = true;
fn.render = function(){
    // console.log(this.indicators);
	this.indicators[this.oldPos].classList.remove('active');
	this.indicators[this.currPos].classList.add('active'); // dont play with this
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
}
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
}
fn.startIteration = function () {
    if (!this.cycle && this.loop == null) {
        this.timeLine.classList.add('animate');
        this.cycle = true;
        this.loop = this.iteration(function () {
            this.to();
        }.bind(this), this.default.delay);
    }
    return;
}
fn.to = function () {
    var next = this.currPos;
	this.findPosition(++next);
    this.timeLine.classList.remove('animate');
    this.timeLine.classList.add('animate');
    return;
};
fn.slideToRight;
fn.findPosition = function (number) {
    var itemsLength = this.items.length;
    if(this.indicators.length != itemsLength){
        throw new Error("Indicators length are not equal with your items!");
    }
    this.oldPos = this.currPos;
    this.currPos = number;
    if (this.currPos != this.oldPos) {
        if (this.currPos > itemsLength - 1) {
            this.currPos = 0;
        } else if (this.currPos < 0) {
            this.currPos = itemsLength - 1;
        }
        if(number > this.oldPos) {this.slideToRight = true} else {this.slideToRight = false};
        this.render();
    };
    return;
}

fn.events = function () {
    var self = this;
    this.liveEvent('click', this.next , function(target){
        if(self.underAnimate){
			self.underAnimate = false;
        	self.findPosition(self.currPos + 1);
		}
    })
    this.liveEvent('click', this.prev , function(target){
        if(self.underAnimate){
			self.underAnimate = false;
        	self.findPosition(self.currPos - 1);
		}
    })
    this.liveEvent('click', this.indicatorsContainer , 'li', function(target, index, children){
        if(self.underAnimate){
            self.underAnimate = false;
            self.findPosition(index);
        }
    });
	document.addEventListener('keydown', function(e){
        this.keyPressed[e.keyCode == 39 ? e.keyCode: null || e.keyCode == 37 ? e.keyCode: null] = true;
		this.keyboardControll();
	}.bind(this));
	document.addEventListener('keyup', function(e){
		this.keyPressed[e.keyCode == 39 ? e.keyCode: null || e.keyCode == 37 ? e.keyCode: null] = false;
		this.keyboardControll();
	}.bind(this));
	
    if (this.default.startCycle == true) {
        this[0].addEventListener('mouseenter', function (e) {
            e.stopPropagation();
            this.stopIteration();
        }.bind(this), false);

        this[0].addEventListener('mouseleave', function (e) {
            e.stopPropagation();
            this.startIteration();
        }.bind(this), false);
    };
    return;
}
fn.keyPressed = {};
fn.keyboardControll = function(){
    if(this.underAnimate){
        this.underAnimate = false;
        if(this.keyPressed['39'] == true){
            var next = this.currPos;
            this.findPosition(++next);
            if(this.default.startCycle){
                this.stopIteration();
            }
        }else if(this.keyPressed['37'] == true){
            var prev = this.currPos;
            this.findPosition(--prev);
            if(this.default.startCycle){
                this.stopIteration();
            }
        }else{
            if(this.default.startCycle){
                this.startIteration();
            }
        }
    }
}

fn.cashing = function () {
    this.next = this[0].querySelectorAll('.tour-control.right')[0];
    this.prev = this[0].querySelectorAll('.tour-control.left')[0];
    this.indicatorsContainer = this[0].querySelector('.tour-indicators');
    this.indicators = this.indicatorsContainer.querySelectorAll("li");
    this.tourWidth = this[0].offsetWidth;
    this.tourInner = this[0].querySelector('.tour-inner');
    this.items = this[0].querySelectorAll('.tour-inner .item');
    this.nextSlide = this.next.click.bind(this.next);
    this.prevSlide = this.prev.click.bind(this.prev);
	this.default = {
		"delay": 2000,
		"startCycle": true,
		"showArrows": true,
		"slideEffect": 'sliding',
		"returnAPI": false
	};
    return;
}
fn.reCash = function(){
    this.indicators = this.indicatorsContainer.querySelectorAll("li");
    this.items = this[0].querySelectorAll('.tour-inner .item');
    this.changeTransition(this.default.slideEffect);
}
fn.watch = function(){
    var mutationObserver = window.MutationObserver || window.WebKitMutationObserver,spy;
    if( MutationObserver ){
        spy = new mutationObserver(function(mutation){
            this.reCash();
        }.bind(this));
        var config = { attributes: false, childList: true, characterData: false };
        spy.observe(this.tourInner, config);
        setTimeout(function(){spy.disconnect()} , this.default.delay);
    }else{
        this.liveEvent('DOMNodeInserted', this.tourInner , this.reCash);
    }
}
fn.addTimeLine = function () {
    var div = document.createElement('div');
    div.className = 'timeLine animate';
    this[0].appendChild(div);
    this.timeLine = div;
    this.timeLine.style.animationDuration = (this.default.delay / 1000) + 's';
    return;
};
fn.transitionEffects = ['sliding','rolling', 'fading'];
fn.changeTransition = function(prop){
	if(typeof prop != 'undefined'){
		var oldTrans = this.default['slideEffect'];
		if(this.transitionEffects.indexOf(prop) > -1){
			this.default['slideEffect'] = prop;
				this.items.forEach(function(el){
					el.classList.remove('item'+oldTrans);
					el.classList.add('item'+this.default.slideEffect);
				}.bind(this));
		}else{
			return 'error property! Transition must be one of the following: ('+this.transitionEffects.join(' or ')+')';
		}
		return 'Transition changed to '+this.default.slideEffect;
	}else{
		return 'Transition applied is '+this.default.slideEffect;
	}
};
fn.version = "v2.5";
fn.init = function (prop) {
    this.cashing();
    this.watch();
	this.extend(prop);
    this.changeTransition(this.default.slideEffect);
	
    this.events();
    if (this.default.startCycle == true) {
        this.addTimeLine();
        this.startIteration();
    }
    if (this.default.showArrows == false) {
        this.next.style.display = 'none';
        this.prev.style.display = 'none';
    }
    return this;
}


fn.apply = function (prop) {
    var self = [];
    this.forEach(function (ele) {
        self.push(new tour(ele).init(prop));
    }.bind(this));
	
	if(self[0].default.returnAPI){
		var obj = {};
		for(var i = 0 ; typeof self[i] == 'object'; i++){
			obj['tour'+i] = {
					"element": self[i][0],
					"next": self[i].nextSlide,
					"prev": self[i].prevSlide,
					"indeicators": self[i].indicators,
					"transition": self[i].changeTransition.bind(self[i])
				};
		}
		return obj;
	}else{
		return true;
	}
};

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




    
      