/**
 * 주소에 참가자가 없을 때 보여 주는 첫 화면입니다. 참가자 화면과 진행자 화면으로 가는 링크가 있습니다.
 */
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {USER_IDS, participantLabel, userLink} from '../shared/people';

export default function StartPage() {
  return (
    <VStack gap={5} padding={6} hAlign="center" vAlign="center" height="100%">
      <Heading level={1}>AI 플레이스 에이전트 UT</Heading>
      <Text color="secondary" justify="center">
        진행자가 안내한 번호 하나만 열어 주세요. 세 분이 같은 방에서 진행해요.
      </Text>
      <Card width="100%">
        <VStack gap={3}>
          {USER_IDS.map((id) => (
            <Link key={id} href={userLink(id)}>
              {participantLabel(id)}
            </Link>
          ))}
          <Link href="?user=admin">진행자 화면</Link>
        </VStack>
      </Card>
    </VStack>
  );
}
