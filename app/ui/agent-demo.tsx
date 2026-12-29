import { useLayoutEffect, useRef, useState } from 'react';
import {
  UserGroupIcon,
  CommandLineIcon,
  ChatBubbleLeftRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  XMarkIcon,
  MagnifyingGlassIcon,
} from '@heroicons/react/24/outline';
import './agent-demo.css';

export const monitors = [
  {
    name: 'Access',
    icon: UserGroupIcon,
    note: 'I built the controls for sharing a project with teammates and changing their roles.',
    pr: 31246,
  },
  {
    name: 'Skill',
    icon: CommandLineIcon,
    note: 'I built the interface for creating, editing and sharing skills across a project.',
    pr: 30855,
  },
  {
    name: 'Chat',
    icon: ChatBubbleLeftRightIcon,
    note: 'I built the shortcuts above chat. They add a skill to the draft so you can check it before sending.',
    pr: 30884,
  },
];

const examples = ['Close', 'Search'];
export function useAgentDemo(initial = -1) {
  const [screen, open] = useState(initial);
  const [member, setMember] = useState(false);
  const [shortcut, setShortcut] = useState(false);
  const [draft, setDraft] = useState(false);
  const [sent, setSent] = useState(false);
  const [example, setExample] = useState(0);
  function clearChat() {
    setDraft(false);
    setSent(false);
  }
  function reset() {
    setMember(false);
    setShortcut(false);
    clearChat();
    setExample(0);
    open(initial);
  }
  const next = !member ? 0 : shortcut || draft ? 2 : 1;
  const prompt = [
    shortcut
      ? 'The shortcut is ready. Share the project so Maya can use it.'
      : 'Your team keeps pasting the same review checklist into chat. Give Maya a shortcut.',
    'Maya joined the project. Turn the saved checklist into a shortcut for her team.',
    sent
      ? 'Maya used the shared checklist. Open Chat to review another button.'
      : draft
      ? 'Maya attached the checklist. Send her draft to see the review.'
      : 'The shortcut is ready. Try it on a button in Maya’s chat.',
  ][next];
  const status = [
    member ? 'Maya joined' : 'Invite Maya',
    shortcut ? 'Shortcut on' : 'Add shortcut',
    !member
      ? 'No access'
      : sent
      ? 'Reviewed'
      : draft
      ? 'Draft ready'
      : 'Try review',
  ];
  return {
    screen,
    open,
    status,
    reset,
    member,
    shortcut,
    draft,
    sent,
    next,
    prompt,
    toggleMember() {
      if (member) clearChat();
      setMember(!member);
    },
    toggleShortcut() {
      setShortcut(!shortcut);
    },
    toggleDraft() {
      setDraft(!draft);
    },
    send() {
      setSent(true);
    },
    label: examples[example],
    another() {
      setExample((example + 1) % examples.length);
      clearChat();
    },
  };
}
type Demo = ReturnType<typeof useAgentDemo>;

export function Implementation({ screen }: { screen: number }) {
  const { note, pr } = monitors[screen];
  return (
    <div className="agent-credit">
      {note}{' '}
      <a href={'https://github.com/coder/coder/pull/' + pr}>
        View PR #{pr} <ArrowUpRightIcon />
      </a>
    </div>
  );
}

function AgentTerminal({ demo }: { demo: Demo }) {
  const { screen, open, member, shortcut, draft, sent, label } = demo;
  const Icon = label === 'Close' ? XMarkIcon : MagnifyingGlassIcon;
  const pane = useRef<HTMLDivElement>(null);
  const previous = useRef({ screen, sent });
  useLayoutEffect(() => {
    // Leave the page in place on initial load of the text overview.
    const node = pane.current!;
    if (previous.current.screen !== screen || previous.current.sent !== sent) {
      node.focus({ preventScroll: true });
      node.parentElement!.scrollTop = 0;
    }
    previous.current = { screen, sent };
  }, [screen, sent]);
  return (
    <div className="agent-glass" data-screen={screen} key={screen}>
      <div className="agent-terminal">
        <nav aria-label="Project simulation">
          {monitors.map(({ name }, i) => (
            <button
              key={name}
              aria-current={screen === i ? 'step' : undefined}
              onClick={() => open(i)}
            >
              {name}
            </button>
          ))}
        </nav>
        <div
          className="agent-pane"
          ref={pane}
          tabIndex={-1}
          role="group"
          aria-label={
            sent && screen === 2
              ? 'Sample review'
              : monitors[screen].name + ' · Storefront project'
          }
          key={screen}
        >
          <small>
            Storefront /{' '}
            {['Project access', 'Project skills', 'Maya’s chat'][screen]}
          </small>
          {screen === 0 && (
            <>
              <h4>{member ? 'Maya is a member' : 'Share with Maya'}</h4>
              <p>
                Maya reviews code for the Storefront team. As a member, she can
                use the team’s saved instructions in chat. Only owners and
                admins can change them.
              </p>
              <div className="agent-actions">
                <button
                  className={member ? '' : 'primary'}
                  onClick={demo.toggleMember}
                >
                  {member ? 'Remove access' : 'Add as member'}
                </button>
                {member && (
                  <button className="primary" onClick={() => open(1)}>
                    Set up skill →
                  </button>
                )}
              </div>
            </>
          )}
          {screen === 1 && (
            <>
              <h4>Check labels</h4>
              <p>
                “Check whether a screen reader can tell what each icon button
                does. If a label is missing, show me the fix.”
              </p>
              <button
                className="skill-switch"
                role="switch"
                aria-checked={shortcut}
                onClick={demo.toggleShortcut}
              >
                <span /> Show as action
              </button>
              <p>
                {shortcut
                  ? 'A Check labels button now appears above the chat box.'
                  : 'Add this saved skill as a shortcut above the team’s chat box.'}
              </p>
              {shortcut && (
                <button
                  className="primary"
                  onClick={() => open(member ? 2 : 0)}
                >
                  {member ? 'Try in Maya’s chat →' : 'Give Maya access →'}
                </button>
              )}
            </>
          )}
          {screen === 2 && !member && (
            <>
              <h4>Project is private</h4>
              <p>
                Maya needs access to Storefront before she can use its review
                checklist.
              </p>
              <button className="primary" onClick={() => open(0)}>
                Share with Maya →
              </button>
            </>
          )}
          {screen === 2 && member && (
            <>
              <h4>{sent ? 'Sample review' : 'Review an icon button'}</h4>
              <div className="review-example">
                <span aria-hidden="true">
                  <Icon />
                </span>
                <code>
                  {'<button'}
                  {sent && <mark>{' aria-label="' + label + '"'}</mark>}
                  {'>'}
                  <wbr />
                  {'<' + label + 'Icon />'}
                  <wbr />
                  {'</button>'}
                </code>
              </div>
              {sent ? (
                <>
                  <p role="status">
                    This button has no accessible name. With the suggested
                    change, a screen reader can announce “{label}, button.”
                  </p>
                  <div className="agent-actions">
                    <button className="primary" onClick={demo.another}>
                      Try another button
                    </button>
                    <button onClick={demo.reset}>Reset demo</button>
                  </div>
                </>
              ) : (
                <>
                  {shortcut || draft ? (
                    <button aria-pressed={draft} onClick={demo.toggleDraft}>
                      {draft ? <CheckIcon /> : '+'} Check labels
                    </button>
                  ) : (
                    <button onClick={() => open(1)}>Add the shortcut →</button>
                  )}
                  <div className="agent-draft">
                    <div>
                      {draft && (
                        <strong className="skill-chip">/check-labels</strong>
                      )}{' '}
                      Review this button.
                    </div>
                    <button
                      className="primary"
                      disabled={!draft}
                      onClick={demo.send}
                    >
                      Send
                    </button>
                  </div>
                  <p>
                    {draft
                      ? 'The saved instructions are attached. Send to see a sample reply.'
                      : shortcut
                      ? 'Select Check labels to attach the team’s checklist.'
                      : 'Enable the shortcut to attach the checklist in one click.'}
                  </p>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function AgentExample() {
  const demo = useAgentDemo(0);
  return (
    <>
      <AgentTerminal demo={demo} />
      <Implementation screen={demo.screen} />
    </>
  );
}
