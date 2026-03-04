import { useState, useCallback } from 'react';
import { DEFAULT_DIMENSIONS, DEFAULT_THRESHOLDS } from '../constants/defaults';

export function useAppState() {
  const [dimensions, setDimensions] = useState(DEFAULT_DIMENSIONS);
  const [audiences, setAudiences] = useState([]);
  const [thresholds, setThresholds] = useState(DEFAULT_THRESHOLDS);
  const [claudeApiKey, setClaudeApiKey] = useState('');
  const [openaiApiKey, setOpenaiApiKey] = useState('');
  const [activeTab, setActiveTab] = useState('setup');

  const updateDimension = useCallback((id, changes) => {
    setDimensions(prev =>
      prev.map(d => (d.id === id ? { ...d, ...changes } : d))
    );
  }, []);

  const addDimension = useCallback(() => {
    const id = `dim-${Date.now()}`;
    setDimensions(prev => [...prev, { id, label: 'New Dimension', description: '' }]);
  }, []);

  const removeDimension = useCallback(id => {
    setDimensions(prev => prev.filter(d => d.id !== id));
  }, []);

  const loadAudiences = useCallback(newAudiences => {
    setAudiences(newAudiences);
    setActiveTab('dashboard');
  }, []);

  const updateAudienceScore = useCallback((audienceId, dimId, value) => {
    setAudiences(prev =>
      prev.map(a =>
        a.id === audienceId
          ? { ...a, scores: { ...a.scores, [dimId]: value } }
          : a
      )
    );
  }, []);

  const updateAudienceLabel = useCallback((audienceId, label) => {
    setAudiences(prev =>
      prev.map(a => (a.id === audienceId ? { ...a, label } : a))
    );
  }, []);

  const addAudience = useCallback(() => {
    const id = `aud-${Date.now()}`;
    const scores = {};
    dimensions.forEach(d => { scores[d.id] = 3; });
    setAudiences(prev => [...prev, { id, label: 'New Audience', scores }]);
  }, [dimensions]);

  const removeAudience = useCallback(id => {
    setAudiences(prev => prev.filter(a => a.id !== id));
  }, []);

  return {
    dimensions, setDimensions,
    audiences, setAudiences,
    thresholds, setThresholds,
    claudeApiKey, setClaudeApiKey,
    openaiApiKey, setOpenaiApiKey,
    activeTab, setActiveTab,
    updateDimension, addDimension, removeDimension,
    loadAudiences,
    updateAudienceScore, updateAudienceLabel, addAudience, removeAudience,
  };
}
