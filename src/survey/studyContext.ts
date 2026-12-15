import {createContext, useContext} from 'react';
import type {Action} from '../shared/actions';

export type StudyControls = {
  enabled: boolean;
  waitingForConnection: boolean;
  showScenario: () => void;
  intercept: (action: Action) => boolean;
  finish: () => void;
};

export const StudyContext = createContext<StudyControls>({
  enabled: false,
  waitingForConnection: false,
  showScenario: () => {},
  intercept: () => false,
  finish: () => {},
});
export const useStudy = () => useContext(StudyContext);
