import type { IDropboxAccountData } from 'app/libs/cloud-sync/dropbox/dropbox.const'

type TAccountInfo = Pick<IDropboxAccountData, 'account_name' | 'email' | 'team_name'>

/**
 * How to call the two accounts when the user logs in to a different one.
 * @internal
 */
export interface IDropboxSwitchLabels {
  previous: string
  current: string
}

const workspaceLabel = (account: TAccountInfo): string | undefined => (
  account.team_name === null ? 'personal account' : account.team_name
)

/**
 * Names of the previous and of the new account. Different Dropbox accounts can have the same name and even the same
 * email address: in that case adds the first detail that tells them apart.
 * @featurePart sync.dropbox-connect
 */
export const getDropboxSwitchLabels = (previous: TAccountInfo, current: TAccountInfo): IDropboxSwitchLabels => {
  const previousName = previous.account_name ?? previous.email ?? 'another account'
  const currentName = current.account_name ?? current.email ?? 'your Dropbox account'
  if (previousName !== currentName) {
    return { previous: previousName, current: currentName }
  }
  const details = [
    [previous.email, current.email],
    [workspaceLabel(previous), workspaceLabel(current)],
  ].find(([a, b]) => a && b && a !== b) ?? ['previous account', 'new account']
  return { previous: `${previousName} (${details[0]})`, current: `${currentName} (${details[1]})` }
}
