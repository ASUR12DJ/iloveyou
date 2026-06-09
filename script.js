
const lyrics=[
{time:6,text:"Streetlights glow and the city's asleep,"},
{time:11,text:"But you're still dancing around in my dreams."},
{time:18,text:"Every little text, every smile you send,"},
{time:21,text:"Turns an ordinary night to something sweet again."},
{time:32,text:"Kavya, you're stuck in my mind,"},
{time:36,text:"Like a favorite song I play all the time."},
{time:41,text:"You call me annoying, then you pull me back near,"},
{time:45,text:"And somehow every moment feels sincere."},
{time:55,text:"You're the reason bad days fade away,"},
{time:59,text:"Like sunlight finding me through the rain."},
{time:66,text:"And when you're mad, I try not to smile,"},
{time:72,text:"Cause even your anger's cute for a while."},
{time:77,text:'You say "leave me alone," then call me again,'},
{time:83,text:"Like we're two little fools who never pretend."},
{time:90,text:'Every late-night talk, every random "hi,"'},
{time:96,text:"Makes me forget the world outside."},
{time:112,text:"Kavya, what did you do to me?"},
{time:116,text:"Now every love song feels like our story."},
{time:123,text:"Every melody, every midnight sky,"},
{time:126,text:"Reminds me of the sparkle in your eyes."},
{time:135,text:"Maybe we're young, maybe we're lost,"},
{time:140,text:"Maybe we never stop acting soft."},
{time:146,text:"But if love is a place where hearts belong,"},
{time:153,text:"Then I've been home with you all along."},
{time:159,text:"So stay a little longer, don't say goodbye,"},
{time:165,text:"Let's keep making memories as time goes by."},
{time:171,text:"And if someday someone asks what happiness means,"},
{time:177,text:"Her name is Kavya, and she's everything to me. ❤️"}
];

function startExperience(){
document.getElementById('apology').style.display='none';
document.getElementById('playerPage').classList.remove('hidden');

const audio=document.getElementById('song');
const container=document.getElementById('lyricsContainer');

lyrics.forEach((l,i)=>{
const div=document.createElement('div');
div.className='lyric';
div.id='lyric-'+i;
div.innerText=l.text;
container.appendChild(div);
});

audio.play();

audio.addEventListener('timeupdate',()=>{
let active=0;
for(let i=0;i<lyrics.length;i++){
if(audio.currentTime>=lyrics[i].time) active=i;
}
document.querySelectorAll('.lyric').forEach(x=>x.classList.remove('active'));
const el=document.getElementById('lyric-'+active);
if(el){
el.classList.add('active');
el.scrollIntoView({behavior:'smooth',block:'center'});
}
});
}
