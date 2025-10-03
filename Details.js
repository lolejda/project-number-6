 import * as React from 'react';
 import { View, Platform } from "react-native";
import { WebView } from "react-native-webview";
import {WebViewDetailedRepository} from './components/styleDetails'


export default class App extends React.Component {
  render() {
        return Platform.OS === "web" ? (
      <iframe src="urlDetail" height={'100%'} width={'100%'} />
    ) : (
      <View style={{ flex: 1 }}>
        <WebView
          source={{ url: "url: urlDetail" }}
          style={{marginTop: 22, flex: 1}}
        />
      </View>
    )
  }
  }

