'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { story, type StoryChoice } from '@/data/story';

const GameLevel = () => {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showChoices, setShowChoices] = useState(false);
  const router = useRouter();

  const currentStory = story[currentLevel];

  useEffect(() => {
    if (currentStory) {
      setIsTyping(true);
      setDisplayedText('');
      setShowChoices(false);
      
      let index = 0;
      const text = currentStory.text;
      
      const typeWriter = setInterval(() => {
        if (index < text.length) {
          setDisplayedText(text.slice(0, index + 1));
          index++;
        } else {
          setIsTyping(false);
          setShowChoices(true);
          clearInterval(typeWriter);
        }
      }, 50);

      return () => clearInterval(typeWriter);
    }
  }, [currentLevel, currentStory]);

  const handleChoice = (choiceIndex: number) => {
    const choice = currentStory.choices?.[choiceIndex];
    if (choice) {
      if (choice.nextLevel !== undefined) {
        setCurrentLevel(choice.nextLevel);
      } else if (choice.action === 'restart') {
        setCurrentLevel(0);
      } else if (choice.action === 'home') {
        router.push('/');
      }
    }
  };

  const handleSkipTyping = () => {
    if (isTyping && currentStory) {
      setDisplayedText(currentStory.text);
      setIsTyping(false);
      setShowChoices(true);
    }
  };

  if (!currentStory) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-400 mb-4">Story not found</h1>
          <button
            onClick={() => router.push('/')}
            className="bg-green-400 text-black px-6 py-3 rounded font-semibold hover:bg-green-300 transition-colors"
          >
            Return to Terminal
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Header */}
      <div className="bg-gray-800 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-green-400">Interactive Portfolio Story</h1>
        <button
          onClick={() => router.push('/')}
          className="text-gray-400 hover:text-white transition-colors"
        >
          ← Back to Terminal
        </button>
      </div>

      {/* Game Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Level indicator */}
          <div className="mb-6">
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>Level {currentStory.level}</span>
              <span>•</span>
              <span>{story.length} total levels</span>
            </div>
          </div>

          {/* Character Image */}
          <div className="flex justify-center mb-8">
            <div className="relative w-32 h-32">
              <Image
                src="/pixel-character.svg"
                alt="Character"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Story Text */}
          <div className="bg-gray-800 rounded-lg p-8 mb-8 min-h-[200px]">
            <div className="text-lg leading-relaxed">
              {displayedText}
              {isTyping && <span className="animate-pulse">|</span>}
            </div>
            
            {isTyping && (
              <button
                onClick={handleSkipTyping}
                className="mt-4 text-sm text-gray-400 hover:text-white transition-colors"
              >
                Click to skip typing animation
              </button>
            )}
          </div>

          {/* Choices */}
          {showChoices && currentStory.choices && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-green-400 mb-4">Choose your path:</h3>
              {currentStory.choices.map((choice: StoryChoice, index: number) => (
                <button
                  key={index}
                  onClick={() => handleChoice(index)}
                  className="w-full text-left bg-gray-700 hover:bg-gray-600 p-4 rounded-lg transition-colors border border-gray-600 hover:border-green-400"
                >
                  <span className="text-green-400 font-mono mr-2">{index + 1}.</span>
                  {choice.text}
                </button>
              ))}
            </div>
          )}

          {/* Game Over or Continue */}
          {showChoices && !currentStory.choices && (
            <div className="text-center">
              <h3 className="text-2xl font-bold text-green-400 mb-4">
                {currentLevel === story.length - 1 ? 'Story Complete!' : 'Chapter End'}
              </h3>
              <div className="space-x-4">
                <button
                  onClick={() => setCurrentLevel(0)}
                  className="bg-green-400 text-black px-6 py-3 rounded font-semibold hover:bg-green-300 transition-colors"
                >
                  Restart Story
                </button>
                <button
                  onClick={() => router.push('/')}
                  className="border border-green-400 text-green-400 px-6 py-3 rounded font-semibold hover:bg-green-400 hover:text-black transition-colors"
                >
                  Return to Terminal
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameLevel;
