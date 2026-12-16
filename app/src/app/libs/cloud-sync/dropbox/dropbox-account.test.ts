import { getDropboxSwitchLabels } from 'app/libs/cloud-sync/dropbox/dropbox-account.function'

describe('getDropboxSwitchLabels', () => {
  const personal = { account_name: 'Ada Rossi', email: 'ada@example.com', team_name: null }

  it('uses only the names when they are different', () => {
    expect(getDropboxSwitchLabels(personal, { ...personal, account_name: 'Ada R.' })).toEqual({ previous: 'Ada Rossi', current: 'Ada R.' })
  })

  it('adds the email when the names are the same', () => {
    expect(getDropboxSwitchLabels(personal, { ...personal, email: 'ada@work.com' }))
      .toEqual({ previous: 'Ada Rossi (ada@example.com)', current: 'Ada Rossi (ada@work.com)' })
  })

  it('adds the workspace when names and emails are the same', () => {
    expect(getDropboxSwitchLabels(personal, { ...personal, team_name: 'Acme' }))
      .toEqual({ previous: 'Ada Rossi (personal account)', current: 'Ada Rossi (Acme)' })
  })

  it('tells apart accounts whose workspace is unknown or has the same name', () => {
    const expected = { previous: 'Ada Rossi (previous account)', current: 'Ada Rossi (new account)' }
    expect(getDropboxSwitchLabels({ ...personal, team_name: undefined }, personal)).toEqual(expected)
    expect(getDropboxSwitchLabels({ ...personal, team_name: 'Acme' }, { ...personal, team_name: 'Acme' })).toEqual(expected)
  })

  it('works without any information on the accounts', () => {
    expect(getDropboxSwitchLabels({}, {})).toEqual({ previous: 'another account', current: 'your Dropbox account' })
  })
})
