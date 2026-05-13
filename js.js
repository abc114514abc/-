let video=document.getElementById('video')
let kaitoubox=video.getElementsByTagName('div')

let sheding=document.getElementById('sheding')
let shedingbox=sheding.getElementsByTagName('div')
 
let zi=document.getElementById('shedingzi')
let shedingzi=zi.getElementsByTagName('p')


// 开头js
kaitoubox[2].onclick=function(){
	window.location='https://ak.hypergryph.com/downloads/android_lastest'
}//安卓
kaitoubox[3].onclick=function(){
	window.open('https://apps.apple.com/cn/app/%E6%98%8E%E6%97%A5%E6%96%B9%E8%88%9F/id1454663939')
}//苹果
kaitoubox[4].onclick=function(){
	window.open('https://mumu.163.com/')
}//模拟器
kaitoubox[5].onclick=function(){
	window.open('https://www.skland.com/game/arknights')
}//官方
for(let i=0;i<kaitoubox.length;i++){
	kaitoubox[i].onmouseover=function(){
		kaitoubox[i].style.outline="1px solid white";
	}
	kaitoubox[i].onmouseout=function(){
		kaitoubox[i].style.outline='none';
	}
}

// 设定js
window.onload=function(){
	shedingbox[0].className='on'
	shedingzi[0].style.display='block'
}
for(let i=0;i<shedingbox.length-2;i++){
	shedingbox[i].onclick=function(){//点击
		for(let j=0;j<shedingbox.length-2;j++){
			shedingzi[j].style.display=''
			shedingbox[j].className=''
		}
		this.className='on'
		shedingzi[i].style.display="block"
		
	}
}

let n = 0;
let list = document.getElementById('list');
let left = document.getElementById('leftBtn'); // 左按钮
let right = document.getElementById('rightBtn');
let num = 4;
let t = setInterval(next, 5000);

function next() {
  n++;
  n = n % num; // 循环切换
  list.style.left = -650 * n + 'px';
}
right.onclick = function() {
  clearInterval(t); // 清除自动播放
  next();
  t = setInterval(next, 3000); // 重新启动自动播放
};

function prev() {
  n--;
  if (n < 0) n = num - 1; // 循环切换
  list.style.left = -650 * n + 'px';
}
// 点击左按钮
left.onclick = function() {
  clearInterval(t);
  prev();
  t = setInterval(next, 3000);
};

