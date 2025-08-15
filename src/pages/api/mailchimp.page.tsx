import MailerLite from '@mailerlite/mailerlite-nodejs'
import { NextApiRequest } from 'next'
import requestIp from 'request-ip'
import * as process from 'process'

export enum MailerLiteGroups {
    'CollectorClub' = '87257202497160653',
    'Drops' = '87257263966783253',
    'General' = '87262487516284520',
    'CI23' = '100294251317822494',
}

export default async function handler(req: NextApiRequest, res: any) {
    const { email_address, group } = req.body
    const ip_address = requestIp.getClientIp(req)

    if (!process.env.MAILER_LITE_KEY) {
        return res
            .status(400)
            .send({ error: true, description: 'Set env variable' })
    }

    try {
        const mailerlite = new MailerLite({
            api_key: process.env.MAILER_LITE_KEY,
        })

        const response = await mailerlite.subscribers.createOrUpdate({
            email: email_address,
            ip_address: ip_address || undefined,
            groups: [group || MailerLiteGroups.General],
            fields: {
                referer: req.headers.referer,
                custom: 'test',
            },
        })

        console.log(response.data)
    } catch (err) {
        console.log(err)
        return res.status(400).send({ error: true })
    }
    return res.status(200).send({ success: true })
}
