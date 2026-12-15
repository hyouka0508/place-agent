import type {ComponentProps} from 'react';
import {Button} from '@astryxdesign/core/Button';

/** 채팅 안의 선택 동작. 접근성 이름과 키보드 동작은 Astryx가 처리한다. */
export function ActionChip({style, variant, ...props}: ComponentProps<typeof Button>) {
  return (
    <Button
      {...props}
      variant={variant === 'secondary' ? 'outline' : variant}
      size="sm"
      width="fit-content"
      style={{
        borderRadius: 'var(--pa-radius-full)',
        paddingInline: 'var(--spacing-3)',
        fontSize: 'var(--font-size-base)',
        minHeight: 'var(--pa-button-sm-height)',
        height: 'auto',
        maxWidth: '100%',
        flexShrink: 0,
        whiteSpace: 'normal',
        wordBreak: 'keep-all',
        ...style,
      }}
    />
  );
}
