import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  Layers,
  Moon,
  RotateCcw,
  Search,
  Sun,
} from 'lucide-react';
import { BackgroundPattern } from '@appica/ui-react/background-pattern';
import { Badge } from '@appica/ui-react/badge';
import { Button } from '@appica/ui-react/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@appica/ui-react/card';
import { Chip, ChipGroup } from '@appica/ui-react/chip';
import { CopyButton } from '@appica/ui-react/copy-button';
import { Input } from '@appica/ui-react/input';
import { Kbd } from '@appica/ui-react/kbd';
import { Separator } from '@appica/ui-react/separator';
import { useAppTheme } from './hooks/useAppTheme';
import {
  INSTALLED_SKILLS,
  SKILL_CATEGORIES,
  type SkillCategoryId,
  type SkillItem,
} from './data/skills';

const SkillDetailDrawer = lazy(() => import('./components/SkillDetailDrawer'));

type CategoryFilter = 'all' | SkillCategoryId;

export default function App() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const { resolvedTheme, setTheme } = useAppTheme();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable;

      if (event.key === '/' && !isEditable) {
        event.preventDefault();
        searchInputRef.current?.focus();
      } else if (event.key === 'Escape' && document.activeElement === searchInputRef.current) {
        searchInputRef.current?.blur();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<SkillCategoryId, number> = {
      'frontend-ui': 0,
      'visual-media': 0,
      'diagram-explainer': 0,
      'testing-dev': 0,
      'chinese-writing': 0,
      'personal-tools': 0,
    };
    for (const skill of INSTALLED_SKILLS) {
      counts[skill.category] += 1;
    }
    return counts;
  }, []);

  const categoryMap = useMemo(
    () => new Map(SKILL_CATEGORIES.map((category) => [category.id, category])),
    [],
  );

  const filteredSkills = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return INSTALLED_SKILLS.filter((skill) => {
      if (activeCategory !== 'all' && skill.category !== activeCategory) {
        return false;
      }
      if (!normalized) {
        return true;
      }
      const haystack = [
        skill.name,
        skill.folder,
        skill.subGroup,
        skill.summary,
        skill.description,
        skill.triggerExample,
        ...skill.tags,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [activeCategory, query]);

  const openSkillDetail = (skill: SkillItem) => {
    setSelectedSkill(skill);
    setDrawerOpen(true);
  };

  const resetFilters = () => {
    setQuery('');
    setActiveCategory('all');
  };

  const isDark = resolvedTheme === 'dark';

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-border-muted bg-background-soft backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Layers className="size-4" />
            </div>
            <div className="flex min-w-0 items-baseline gap-2">
              <span className="truncate text-sm font-semibold tracking-tight text-foreground-intense">
                Skill Vault
              </span>
              <span className="hidden text-xs text-foreground-muted sm:inline">
                已安装技能目录
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Badge variant="soft" size="sm" className="tabular-nums">
              共 {INSTALLED_SKILLS.length} 个自装 Skill
            </Badge>
            <Button
              variant="soft"
              size="icon-sm"
              className="min-h-11 min-w-11 border border-border-muted bg-background-soft backdrop-blur-md sm:min-h-0 sm:min-w-0"
              aria-label={isDark ? '切换到浅色模式' : '切换到深色模式'}
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
            >
              {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero with Appica BackgroundPattern */}
      <section className="relative overflow-hidden border-b border-border-muted">
        <BackgroundPattern
          variant="dots"
          spotlight={260}
          className="bg-background-subtle"
        >
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-11">
            <div className="max-w-2xl space-y-2.5">
              <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground-intense sm:text-4xl">
                已安装的自定义 Skill 清单
              </h1>
              <p className="text-sm leading-relaxed text-foreground-muted sm:text-base">
                收录当前配置的 {INSTALLED_SKILLS.length} 个自行安装 Skill，覆盖 6 大分类。支持按名称、标签与触发场景实时检索，点击任意卡片查看详细说明与调用方式。
              </p>
            </div>
          </div>
        </BackgroundPattern>
      </section>

      {/* Main Content on subtle dotted canvas so glass cards refract cleanly */}
      <BackgroundPattern
        variant="dots"
        cellSize={22}
        className="bg-background-subtle"
      >
        <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Search & Category Controls */}
        <section aria-label="检索与分类筛选" className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full sm:max-w-md">
              <Input
                ref={searchInputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onClear={() => setQuery('')}
                clearable
                placeholder="搜索 Skill 名称、用途或标签..."
                inputProps={{
                  'aria-label': '搜索已安装的 Skill',
                  type: 'search',
                }}
                startSlot={<Search className="size-4 text-foreground-muted" />}
                endSlot={!query ? <Kbd size="sm">/</Kbd> : undefined}
              />
            </div>

            <div className="flex items-center justify-between gap-3 text-xs text-foreground-muted sm:justify-end">
              <span role="status" aria-live="polite" aria-atomic="true" className="tabular-nums">
                显示{' '}
                <strong className="font-semibold text-foreground-intense">
                  {filteredSkills.length}
                </strong>{' '}
                / {INSTALLED_SKILLS.length} 个技能
              </span>
              {(query || activeCategory !== 'all') && (
                <Button
                  variant="soft"
                  size="sm"
                  className="min-h-11 border border-border-muted bg-background-soft backdrop-blur-md sm:min-h-0"
                  onClick={resetFilters}
                >
                  <RotateCcw className="size-3.5" />
                  重置筛选
                </Button>
              )}
            </div>
          </div>

          <ChipGroup
            size="md"
            role="group"
            aria-label="按分类筛选 Skill"
            className="flex flex-wrap gap-2"
          >
            <Chip
              variant={activeCategory === 'all' ? 'primary' : 'soft'}
              aria-pressed={activeCategory === 'all'}
              className="min-h-10 sm:min-h-0"
              onClick={() => setActiveCategory('all')}
            >
              全部
              <span className="ml-1 tabular-nums opacity-75">{INSTALLED_SKILLS.length}</span>
            </Chip>
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <Chip
                  key={category.id}
                  variant={isSelected ? 'primary' : 'outline'}
                  aria-pressed={isSelected}
                  className="min-h-10 sm:min-h-0"
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.label}
                  <span className="ml-1 tabular-nums opacity-75">
                    {categoryCounts[category.id]}
                  </span>
                </Chip>
              );
            })}
          </ChipGroup>
        </section>

        <Separator />

        {/* Skill Cards Grid */}
        {filteredSkills.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((skill) => {
              const category = categoryMap.get(skill.category);
              return (
                <Card
                  key={skill.id}
                  frame="glass"
                  className="group relative border-border bg-background-soft backdrop-blur-md transition-[border-color,box-shadow] focus-within:ring-2 focus-within:ring-ring hover:border-border-strong hover:shadow-md dark:border-white/15 dark:bg-white/10"
                  contentProps={{ className: 'flex h-full flex-col justify-between bg-background/90 backdrop-blur-sm' }}
                >
                  <CardHeader className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      {category && (
                        <Badge variant={category.badgeVariant} size="xs">
                          {category.shortLabel}
                        </Badge>
                      )}
                      <span className="truncate text-xs text-foreground-subtle">
                        {skill.subGroup}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <CardTitle
                        render={<h2 />}
                        className="text-base font-semibold tracking-tight text-foreground-intense"
                      >
                        <button
                          type="button"
                          onClick={() => openSkillDetail(skill)}
                          className="flex w-full cursor-pointer items-center text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                        >
                          <span className="truncate">{skill.name}</span>
                        </button>
                      </CardTitle>
                      <CardDescription className="line-clamp-2 text-xs leading-relaxed text-foreground-muted">
                        {skill.summary}
                      </CardDescription>
                    </div>

                    <p className="truncate pt-0.5 text-xs text-foreground-subtle">
                      {skill.tags.slice(0, 3).join(' · ')}
                    </p>
                  </CardHeader>

                  <CardFooter className="mt-2 flex items-center justify-between gap-2 border-t border-border-muted pt-3">
                    <span className="text-xs text-foreground-subtle">查看详情</span>
                    <CopyButton
                      value={skill.name}
                      variant="soft"
                      size="icon-sm"
                      className="relative z-10 min-h-11 min-w-11 shrink-0 border border-border-muted bg-background-soft backdrop-blur-md sm:min-h-0 sm:min-w-0"
                      label={`复制 ${skill.name}`}
                      copiedLabel="已复制"
                    />
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border-strong bg-background-subtle px-6 py-16 text-center">
            <Search className="mb-3 size-8 text-foreground-subtle" />
            <h2 className="text-lg font-semibold tracking-tight text-foreground-intense">
              没有找到匹配的 Skill
            </h2>
            <p className="mt-1 max-w-sm text-xs text-foreground-muted">
              试试换一个关键词（如 UI、动效、测试、OSS），或者清空当前分类筛选。
            </p>
            <Button
              variant="soft"
              size="sm"
              className="mt-4 min-h-11 border border-border-muted bg-background-soft backdrop-blur-md sm:min-h-0"
              onClick={resetFilters}
            >
              <RotateCcw className="size-3.5" />
              显示全部 {INSTALLED_SKILLS.length} 个技能
            </Button>
          </div>
        )}
        </main>
      </BackgroundPattern>

      {/* Footer */}
      <footer className="mt-8 border-t border-border-muted">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-foreground-subtle sm:flex-row sm:px-6">
          <span>Built with React 19 · Tailwind CSS v4 · Appica UI</span>
          <span>
            增删本地 Skill 后可运行{' '}
            <code className="font-mono text-foreground-muted">npm run sync</code> 核对差异
          </span>
        </div>
      </footer>

      {selectedSkill && (
        <Suspense fallback={null}>
          <SkillDetailDrawer
            skill={selectedSkill}
            open={drawerOpen}
            onOpenChange={setDrawerOpen}
          />
        </Suspense>
      )}
    </div>
  );
}
