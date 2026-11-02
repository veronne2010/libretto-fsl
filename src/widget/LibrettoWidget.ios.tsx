import { HStack, Spacer, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding, widgetURL } from '@expo/ui/swift-ui/modifiers';
import { createWidget } from 'expo-widgets';

type Props = { total: string; orient: string; fsl: string; year: string };

// Il corpo gira in un runtime isolato dentro l'estensione widget: niente variabili esterne, solo componenti SwiftUI.
const LibrettoWidget = (props: Props) => {
  'widget';
  return (
    <VStack
      alignment="leading"
      spacing={2}
      modifiers={[
        padding({ all: 4 }),
        containerBackground('#1D4ED8', 'widget'),
        widgetURL('librettofsl://nuova'),
      ]}
    >
      <Text modifiers={[font({ size: 12, weight: 'bold' }), foregroundStyle('#D6E2FF')]}>Libretto FSL</Text>
      <Text modifiers={[font({ size: 32, weight: 'bold' }), foregroundStyle('#FFFFFF')]}>{props.total} h</Text>
      <HStack spacing={12}>
        <Text modifiers={[font({ size: 12, weight: 'bold' }), foregroundStyle('#FFD768')]}>Orient. {props.orient} h</Text>
        <Text modifiers={[font({ size: 12, weight: 'bold' }), foregroundStyle('#FFFFFF')]}>FSL {props.fsl} h</Text>
      </HStack>
      <Spacer />
      <Text modifiers={[font({ size: 11 }), foregroundStyle('#D6E2FF')]}>{props.year || 'Apri l’app per iniziare'}</Text>
    </VStack>
  );
};

export default createWidget('LibrettoWidget', LibrettoWidget, { total: '0', orient: '0', fsl: '0', year: '' });
