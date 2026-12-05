/**
 * 주소에 참가자가 없을 때 보여 주는 첫 화면입니다. 참가자 화면과 진행자 화면으로 가는 링크가 있습니다.
 */
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {PEOPLE, USER_IDS} from '../shared/people';

export default function StartPage() {
  return (
    <VStack gap={5} padding={6} hAlign="center" vAlign="center" height="100%">
      <Heading level={1}>AI 플레이스 에이전트 UT</Heading>
      <Text color="secondary" justify="center">
        참가자마다 다른 창에서 주소를 열어 주세요.
      </Text>
      <Card width="100%">
        <VStack gap={3}>
          {USER_IDS.map((id, index) => (
            <Link key={id} href={`?user=${id}`}>
              {`P0${index + 1} ${PEOPLE[id].fullName}${index === 0 ? ' (주최자)' : ''}`}
            </Link>
          ))}
          <Link href="?user=admin">진행자 화면</Link>
        </VStack>
      </Card>
    </VStack>
  );
}
