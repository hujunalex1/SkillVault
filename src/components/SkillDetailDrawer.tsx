import { Sparkles, Terminal, AlertCircle } from 'lucide-react';
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
} from '@appica/ui-react/drawer';
import { Badge } from '@appica/ui-react/badge';
import { Button } from '@appica/ui-react/button';
import { CopyButton } from '@appica/ui-react/copy-button';
import { SKILL_CATEGORIES, type SkillItem } from '../data/skills';

interface SkillDetailDrawerProps {
  skill: SkillItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function SkillDetailDrawer({
  skill,
  open,
  onOpenChange,
}: SkillDetailDrawerProps) {
  const category = skill
    ? SKILL_CATEGORIES.find((item) => item.id === skill.category)
    : undefined;

  return (
    <Drawer side="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="w-full max-w-lg" closeLabel="关闭详情">
        {skill && (
          <>
            <DrawerHeader className="space-y-2 pb-3">
              <div className="flex flex-wrap items-center gap-1.5 pr-8">
                {category && (
                  <Badge variant={category.badgeVariant} size="sm">
                    {category.label}
                  </Badge>
                )}
                <Badge variant="outline" size="sm">
                  {skill.subGroup}
                </Badge>
              </div>
              <DrawerTitle className="text-lg font-semibold tracking-tight text-foreground-intense break-all sm:text-xl">
                {skill.name}
              </DrawerTitle>
              <DrawerDescription className="text-xs leading-relaxed text-foreground-muted sm:text-sm">
                {skill.summary}
              </DrawerDescription>
            </DrawerHeader>

            <DrawerBody className="space-y-4 py-3">
              {skill.note && (
                <div className="flex items-start gap-2 rounded-lg border border-border-strong bg-background-muted px-3 py-2.5 text-xs leading-relaxed text-foreground-strong">
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-warning" />
                  <span>{skill.note}</span>
                </div>
              )}

              <section className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground-muted">
                  <Sparkles className="size-3.5" />
                  <span>触发示例</span>
                </div>
                <div className="flex items-start justify-between gap-2 rounded-lg border border-border bg-background-subtle px-3 py-2.5">
                  <p className="text-xs leading-relaxed text-foreground-emphasis sm:text-sm">
                    “{skill.triggerExample}”
                  </p>
                  <CopyButton
                    value={skill.triggerExample}
                    variant="soft"
                    size="icon-sm"
                    label="复制触发示例"
                    copiedLabel="已复制"
                    className="min-h-11 min-w-11 shrink-0 border border-border-muted bg-background-soft backdrop-blur-md sm:min-h-0 sm:min-w-0"
                  />
                </div>
              </section>

              <section className="space-y-1.5">
                <div className="text-xs font-medium text-foreground-muted">原始英文定义</div>
                <p className="rounded-lg border border-border-muted bg-background-subtle px-3 py-2.5 text-xs leading-relaxed text-foreground">
                  {skill.description}
                </p>
              </section>

              <section className="space-y-1.5">
                <div className="text-xs font-medium text-foreground-muted">能力标签</div>
                <div className="flex flex-wrap gap-1.5">
                  {skill.tags.map((tag) => (
                    <Badge key={tag} variant="soft" size="sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </section>
            </DrawerBody>

            <DrawerFooter className="flex flex-row items-center justify-between gap-2 pt-3">
              <CopyButton
                value={`请使用 ${skill.name} skill：`}
                variant="soft"
                size="sm"
                copiedLabel="已复制调用前缀"
                icon={<Terminal className="size-3.5" />}
                className="min-h-11 border border-border-muted bg-background-soft backdrop-blur-md sm:min-h-0"
              >
                复制调用前缀
              </CopyButton>
              <DrawerClose
                className="min-h-11 border border-border-muted bg-background-soft backdrop-blur-md sm:min-h-0"
                render={<Button variant="soft" size="sm" />}
              >
                关闭
              </DrawerClose>
            </DrawerFooter>
          </>
        )}
      </DrawerContent>
    </Drawer>
  );
}
