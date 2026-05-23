export interface MachineParams {
  poles: number;
  frequency: number;
  voltage: number;
  resistanceStator: number;
  reactanceStator: number;
  resistanceRotor: number;
  reactanceRotor: number;
  magnetizingReactance: number;
  slip: number;
}

export const DEFAULT_PARAMS: MachineParams = {
  poles: 4,
  frequency: 50,
  voltage: 400,
  resistanceStator: 0.5,
  reactanceStator: 1.2,
  resistanceRotor: 0.4,
  reactanceRotor: 1.0,
  magnetizingReactance: 35,
  slip: 0.05,
};
