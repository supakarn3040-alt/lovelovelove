const USERNAME="Supakarn";
const PASSWORD="200869";
const $=(id)=>document.getElementById(id);
const loginForm=$("login-form"), loginScreen=$("login-screen"), siteScreen=$("site-screen");
const song=$("song");
let selectedChoice="";
function showOnly(id){
  ["choice-page","goodbye-page","letter-one","letter-two"].forEach(x=>$(x).classList.toggle("hidden",x!==id));
  window.scrollTo({top:0,behavior:"smooth"});
}
async function notifyOwner(choice){
  try{
    const response=await fetch("/api/notify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({choice})});
    if(!response.ok) throw new Error("notification unavailable");
  }catch(error){
    // Notification is optional until Telegram credentials are configured.
  }
}
loginForm.addEventListener("submit",async event=>{
  event.preventDefault();
  if($("username").value.trim()!==USERNAME||$("password").value!==PASSWORD){
    $("login-error").textContent="Username หรือ Password ไม่ถูกต้อง ลองอีกครั้งนะ";return;
  }
  $("login-error").textContent="";
  loginScreen.classList.add("hidden");siteScreen.classList.remove("hidden");
  showOnly("choice-page");
  song.volume=.72;
  try{await song.play();}catch(e){/* Browser autoplay restrictions may require another user gesture. */}
});
$("stop-song").addEventListener("click",()=>{song.pause();song.currentTime=0;$("stop-song").textContent="หยุดแล้ว";});
$("yes-choice").addEventListener("click",()=>{selectedChoice="กลับมาดีกานนนน";notifyOwner(selectedChoice);showOnly("letter-one");});
$("no-choice").addEventListener("click",()=>{selectedChoice="พอแค่ตรงนี้";notifyOwner(selectedChoice);showOnly("goodbye-page");});
document.querySelectorAll(".flip-card").forEach(card=>card.addEventListener("click",()=>card.classList.toggle("flipped")));
document.querySelector(".next-page").addEventListener("click",()=>showOnly("letter-two"));
document.querySelector(".back-letter").addEventListener("click",()=>showOnly("letter-one"));
document.querySelector(".back-choice").addEventListener("click",()=>showOnly("choice-page"));
