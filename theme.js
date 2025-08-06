
import {
  MD3LightTheme as PaperLightTheme,
  MD3DarkTheme as PaperDarkTheme,
} from 'react-native-paper';

export const LightTheme = {
  ...PaperLightTheme,
  colors: {
    ...PaperLightTheme.colors,
    primary: '#0059ffff',       
    background: '#FFFFFF',  
    surface: '#F4F4F4',        
    secondary: '#A9A9A9',    
    text: '#000000',           
    onPrimary: '#000000',
    outline: '#D3D3D3',         
  },
};

export const DarkTheme = {
  ...PaperDarkTheme,
  colors: {
    ...PaperDarkTheme.colors,
    primary: '#0059ffff',        
    background: '#121212',     
    surface: '#1E1E1E',         
    secondary: '#CCCCCC',       
    text: '#FFFFFF',            
    onPrimary: '#000000',
    outline: '#333333',
  },
};
