import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, ArrowRight, Camera, Heart, Pause, Play, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import './style.css';

const START_DELAY = 30000; // 30 seconds before the slideshow begins
const SLIDE_INTERVAL = 3500; // time each photo stays on screen
const captions = ['Our little sunshine ☀️', 'The sweetest smile', 'A year full of wonder', 'Tiny hands, big dreams', 'Our favorite little adventure', 'One whole year of you 💛'];

function StarField() {
  return <div className="star-field" aria-hidden="true">
    {Array.from({ length: 18 }, (_, i) => <span key={i} className={`spark spark-${i % 6}`} style={{ left: `${(i * 47 + 13) % 96}%`, top: `${(i * 31 + 9) % 90}%`, animationDelay: `${(i % 5) * .65}s`, '--spark-size': `${3 + (i % 3) * 2}px` }} />)}
    <i className="shooting-star" />
  </div>;
}

function StarBurst({ className = '' }) {
  return <div className={`star-burst ${className}`} aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ '--ray': `${i * 30}deg`, '--delay': `${(i % 4) * .12}s` }} />)}</div>;
}

function App() {
  const [photos, setPhotos] = useState([]);
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(false);
  const [remaining, setRemaining] = useState(30);
  const [countdownKey, setCountdownKey] = useState(0);
  const audioRef = useRef(null);
  const musicTimer = useRef(null);

  const playBirthdayTune = useCallback(() => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const audio = audioRef.current || new AudioContextClass();
    audioRef.current = audio;
    audio.resume();
    const melody = [392,392,440,392,523,494,392,392,440,392,587,523,392,392,784,659,523,494,440,698,698,659,523,587,523];
    let cursor = audio.currentTime + .08;
    melody.forEach((frequency, i) => {
      const duration = i === 5 || i === 11 || i === 18 || i === 24 ? .55 : .29;
      const oscillator = audio.createOscillator();
      const volume = audio.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      volume.gain.setValueAtTime(.0001, cursor);
      volume.gain.exponentialRampToValueAtTime(.085, cursor + .035);
      volume.gain.exponentialRampToValueAtTime(.0001, cursor + duration);
      oscillator.connect(volume).connect(audio.destination);
      oscillator.start(cursor);
      oscillator.stop(cursor + duration + .02);
      cursor += duration + .055;
    });
    musicTimer.current = window.setTimeout(playBirthdayTune, Math.max(100, (cursor - audio.currentTime) * 1000 + 450));
  }, []);

  const toggleSound = () => {
    if (sound) {
      window.clearTimeout(musicTimer.current);
      musicTimer.current = null;
      setSound(false);
    } else {
      setSound(true);
      playBirthdayTune();
    }
  };

  useEffect(() => () => {
    window.clearTimeout(musicTimer.current);
    audioRef.current?.close();
  }, []);

  const beginMemories = useCallback(async () => {
    try {
      const response = await fetch('/upload/gallery.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('Gallery list could not be loaded');
      const filenames = await response.json();
      setPhotos(Array.isArray(filenames) ? filenames.filter(name => typeof name === 'string' && name.trim()).map(name => ({ name, url: `/upload/${encodeURIComponent(name)}` })) : []);
    } catch (error) {
      console.error('Could not load images from public/upload:', error);
      setPhotos([]);
    }
    setIndex(0);
    setPaused(false);
    setActive(true);
  }, []);

useEffect(() => {
    if (active) return;
    const startAt = Date.now() + START_DELAY;
    const timer = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((startAt - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds === 0) { clearInterval(timer); beginMemories(); }
    }, 1000);
    return () => clearInterval(timer);
  }, [active, countdownKey, beginMemories]);
  useEffect(() => {
    if (!active || paused || photos.length < 2) return;
    const timer = setInterval(() => setIndex(i => (i + 1) % photos.length), SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [active, paused, photos.length]);
  const go = dir => photos.length && setIndex(i => (i + dir + photos.length) % photos.length);
  const current = photos[index];
  const fmt = n => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
  const returnToWelcome = () => { setActive(false); setRemaining(30); setCountdownKey(key => key + 1); };

  return <main className="app">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar"><a className="brand" href="#"><span className="brand-icon"><Sparkles size={17}/></span> A little keepsake</a><span className="top-note">Jasvanth's first trip around the sun</span><button className="sound-button" onClick={toggleSound} aria-label="Toggle birthday music">{sound ? <Volume2 size={17}/> : <VolumeX size={17}/>}<span>{sound ? 'Music on' : 'Play music'}</span></button></header>
    {!active ? <section className="welcome">
      <StarField/>
      <StarBurst className="burst-one"/><StarBurst className="burst-two"/><StarBurst className="burst-three"/>
      <div className="paper-stars" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <span key={i} style={{ '--paper-x': `${(i * 37 + 6) % 100}%`, '--paper-delay': `${(i % 9) * .8}s`, '--paper-size': `${10 + (i % 3) * 4}px` }}>✦</span>)}</div>
      <div className="confetti confetti-a">✦</div><div className="confetti confetti-b">✧</div><div className="confetti confetti-c">✦</div>
      <div className="hero-card">
        <div className="eyebrow"><span/> OUR LITTLE STAR IS ONE <span/></div>
        <div className="one-wrap"><span className="tiny-star star-left">✦</span><span className="one">1</span><span className="tiny-star star-right">✧</span></div>
        <p className="intro">One whole year of giggles, cuddles &amp; magic</p>
        <h1>Happy Birthday<br/><em>Jasvanth</em></h1>
        <div className="hero-rule"><span>♥</span></div>
        <p className="hero-sub">Our hearts have never been so full.</p>
        <div className="countdown"><span className="pulse-dot"/> THE MEMORIES BEGIN IN <b>{fmt(remaining)}</b></div>
        <div className="actions"><button className="primary-button" onClick={beginMemories}><Play size={16} fill="currentColor"/> Start memories</button><button className="text-button" onClick={returnToWelcome}><RotateCcw size={15}/> Welcome</button></div>
        <p className="photo-hint">Your photos will appear from the upload folder</p>
      </div>
      <div className="footer-note"><Heart size={13} fill="currentColor"/> MADE WITH ALL OUR LOVE <Heart size={13} fill="currentColor"/></div>
    </section> : <section className="slideshow">
      <div className="show-head"><div><div className="eyebrow small"><span/> THE YEAR THAT WAS <span/></div><h2>Little moments, <em>big love.</em></h2></div><div className="counter">{String(index + 1).padStart(2,'0')} <i>/</i> {String(photos.length).padStart(2,'0')}</div></div>
      <div className="photo-stage">
        {current ? <img key={current.url} className="photo" src={current.url} alt={current.name}/> : <div className="empty-photo"><div className="empty-icon"><Camera size={26}/></div><h3>Your memories belong here</h3><p>Add image filenames to public/upload/gallery.json to show them here.</p></div>}
        {current && <><div className="photo-vignette"/><StarField/><button className="arrow prev" onClick={() => go(-1)} aria-label="Previous photo"><ArrowLeft/></button><button className="arrow next" onClick={() => go(1)} aria-label="Next photo"><ArrowRight/></button><div className="photo-caption"><span className="caption-kicker">MEMORY {String(index+1).padStart(2,'0')}</span><p>{captions[index % captions.length]}</p><span className="photo-name">{current.name}</span></div></>}
      </div>
      <div className="show-controls"><div className="progress-track">{photos.map((p,i)=><button key={p.url} className={`progress-segment ${i===index?'selected':''}`} onClick={() => setIndex(i)} aria-label={`Show photo ${i+1}`}><span/></button>)}</div><div className="control-row"><span className="interval-note">{photos.length > 1 ? 'A new memory every few seconds' : 'No images listed in the upload folder yet'}</span><div className="control-buttons"><button className="control" onClick={returnToWelcome}><RotateCcw size={15}/> Welcome</button></div></div></div>
    </section>}
    <div className="page-bottom"><span>JASVANTH · ONE YEAR OF WONDER</span><span>✦ &nbsp; OUR LITTLE SUNSHINE &nbsp; ✦</span></div>
  </main>;
}

createRoot(document.getElementById('root')).render(<App/>);


