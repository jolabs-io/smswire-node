// Generated from sdks/openapi.json by test/types.test.ts. Do not edit.
/* eslint-disable */
export interface paths {
    "/v1/p/{project}/campaigns": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        /** List the project's campaigns, newest first */
        get: operations["listCampaigns"];
        put?: never;
        /**
         * Create a campaign (as a draft)
         * @description Nothing goes out until `POST /campaigns/{id}/send`. Marketing needs `consent: true` -- that the recipients agreed to hear from you -- and `stop_footer` ends every marketing message with your opt-out line, counted in its SMS parts. With `cron` it repeats instead of sending once.
         */
        post: operations["createCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/p/{project}/campaigns/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Campaign id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        /** Get one campaign */
        get: operations["getCampaign"];
        put?: never;
        post?: never;
        /** Delete a campaign (its runs stay in the message log) */
        delete: operations["deleteCampaign"];
        options?: never;
        head?: never;
        /**
         * Change a campaign
         * @description Absent fields stay as they are. A campaign is read fresh at every run, so a change reaches the runs still to come.
         */
        patch: operations["updateCampaign"];
        trace?: never;
    };
    "/v1/p/{project}/campaigns/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Campaign id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Stop it for good
         * @description What is still on the server is cancelled and refunded; what a phone already has goes out. Its timer stops.
         */
        post: operations["cancelCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/p/{project}/campaigns/{id}/control": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Campaign id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Hold its runs, or let them carry on */
        post: operations["controlCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/p/{project}/campaigns/{id}/preview": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Campaign id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        /**
         * Count who it would reach right now
         * @description Groups are read, numbers listed twice counted once, and the exclusions applied. Nothing is queued.
         */
        get: operations["previewCampaign"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/p/{project}/campaigns/{id}/results": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Campaign id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        /**
         * How it did: delivery, SMS parts, replies and opt-outs
         * @description Replies and opt-outs are attributed as they arrive, to the campaign that last texted that number before it wrote back: replies from people it texted, not proof it caused them.
         */
        get: operations["campaignResults"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/p/{project}/campaigns/{id}/send": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Campaign id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Start it: now, at its time, or on its cron
         * @description Answers `queued` with a `batch_id` when messages go out, or `scheduled` when it waits for `send_at` or its cron. A campaign still sending is refused with 409 `campaign_already_sending`; marketing without consent with 400 `consent_required`.
         */
        post: operations["sendCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/p/{project}/groups": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        /** List the workspace's contact groups */
        get: operations["listGroups"];
        put?: never;
        /**
         * Create a contact group
         * @description Groups belong to the workspace: every project's key sees them. With `keywords`, someone who texts one of them to a workspace phone joins.
         */
        post: operations["createGroup"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/p/{project}/groups/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Group id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        /** Get one contact group */
        get: operations["getGroup"];
        put?: never;
        post?: never;
        /** Delete a group (its contacts stay) */
        delete: operations["deleteGroup"];
        options?: never;
        head?: never;
        /**
         * Rename a group or change its join keywords and reply
         * @description Absent fields stay as they are; `keywords: []` turns joining by text off.
         */
        patch: operations["updateGroup"];
        trace?: never;
    };
    "/v1/p/{project}/groups/{id}/members": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Group id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        /** List the people in a group, alphabetically */
        get: operations["listGroupMembers"];
        put?: never;
        /**
         * Add people to a group by number
         * @description Numbers that are not contacts yet become contacts. A given name replaces the contact's; fields merge.
         */
        post: operations["addGroupMembers"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/p/{project}/groups/{id}/members/{phone}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Group id. */
                id: string;
                /** @description The number, URL-encoded (`%2B14155550123`). */
                phone: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Take a number out of a group (the contact stays) */
        delete: operations["removeGroupMember"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/p/{project}/messages": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        /** List messages, newest first */
        get: operations["listMessages"];
        put?: never;
        /** Send one SMS */
        post: operations["sendMessage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/p/{project}/messages/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Message id (`msg_…`). */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        /** Get one message */
        get: operations["getMessage"];
        put?: never;
        post?: never;
        /** Cancel a message that has not reached a phone yet */
        delete: operations["cancelMessage"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/p/{project}/messages/bulk": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Send a batch
         * @description Invalid or opted-out items are rejected one by one; the rest are queued as one batch.
         */
        post: operations["sendBulk"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/p/{project}/otp": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Text a fresh code */
        post: operations["sendOtp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/p/{project}/otp/verify": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Check a code */
        post: operations["verifyOtp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/p/{project}/schedules": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        /** List the project's recurring sends */
        get: operations["listSchedules"];
        put?: never;
        /** Create a recurring send */
        post: operations["createSchedule"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/p/{project}/schedules/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Schedule id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        /** Get one recurring send, with its recent runs */
        get: operations["getSchedule"];
        put?: never;
        post?: never;
        /** Delete a recurring send */
        delete: operations["deleteSchedule"];
        options?: never;
        head?: never;
        /**
         * Change a recurring send
         * @description Absent fields stay as they are; recipients can't change.
         */
        patch: operations["updateSchedule"];
        trace?: never;
    };
    "/v1/p/{project}/status": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        /**
         * The project's phones, and whether one is online
         * @description Check before sending: with no phone, sending answers 409 `no_device`; with phones but none online, messages wait for one.
         */
        get: operations["getStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export interface webhooks {
    alert: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * A phone needs attention, or is fine again
         * @description POSTed to the workspace's alert webhook URL.
         */
        post: {
            parameters: {
                query?: never;
                header: {
                    /** @description Same for every retry of one delivery. */
                    "X-SMSWire-Delivery": string;
                    "X-SMSWire-Event": string;
                    /** @description `t=<unix seconds>,v1=<hex HMAC-SHA256(signing secret, "<t>.<raw body>")>`. Reject a `t` older than 5 minutes. */
                    "X-SMSWire-Signature": string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": components["schemas"]["AlertWebhookPayload"];
                };
            };
            responses: {
                /** @description Received. Anything else (or no answer in 10 s) is retried. */
                "2XX": {
                    headers: {
                        [name: string]: unknown;
                    };
                    content?: never;
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "group.joined": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Someone joined a group by keyword
         * @description POSTed to the webhook URL of the project whose phone got the keyword, after that text's message.received.
         */
        post: {
            parameters: {
                query?: never;
                header: {
                    /** @description Same for every retry of one delivery. */
                    "X-SMSWire-Delivery": string;
                    "X-SMSWire-Event": string;
                    /** @description `t=<unix seconds>,v1=<hex HMAC-SHA256(signing secret, "<t>.<raw body>")>`. Reject a `t` older than 5 minutes. */
                    "X-SMSWire-Signature": string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": components["schemas"]["GroupJoinedWebhookPayload"];
                };
            };
            responses: {
                /** @description Received. Anything else (or no answer in 10 s) is retried. */
                "2XX": {
                    headers: {
                        [name: string]: unknown;
                    };
                    content?: never;
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "message.received": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * The phone received a reply
         * @description POSTed to the project's webhook URL.
         */
        post: {
            parameters: {
                query?: never;
                header: {
                    /** @description Same for every retry of one delivery. */
                    "X-SMSWire-Delivery": string;
                    "X-SMSWire-Event": string;
                    /** @description `t=<unix seconds>,v1=<hex HMAC-SHA256(signing secret, "<t>.<raw body>")>`. Reject a `t` older than 5 minutes. */
                    "X-SMSWire-Signature": string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": components["schemas"]["InboundWebhookPayload"];
                };
            };
            responses: {
                /** @description Received. Anything else (or no answer in 10 s) is retried. */
                "2XX": {
                    headers: {
                        [name: string]: unknown;
                    };
                    content?: never;
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "message.status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * A message changed status
         * @description POSTed to the project's webhook URL. One message's updates arrive in order; the same event can arrive twice.
         */
        post: {
            parameters: {
                query?: never;
                header: {
                    /** @description Same for every retry of one delivery. */
                    "X-SMSWire-Delivery": string;
                    "X-SMSWire-Event": string;
                    /** @description `t=<unix seconds>,v1=<hex HMAC-SHA256(signing secret, "<t>.<raw body>")>`. Reject a `t` older than 5 minutes. */
                    "X-SMSWire-Signature": string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": components["schemas"]["StatusWebhookPayload"];
                };
            };
            responses: {
                /** @description Received. Anything else (or no answer in 10 s) is retried. */
                "2XX": {
                    headers: {
                        [name: string]: unknown;
                    };
                    content?: never;
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export interface components {
    schemas: {
        AlertWebhookPayload: {
            alert: {
                created_at: string;
                device: {
                    id: string;
                    name: string;
                };
                id: string;
                kind: string;
                message: string;
                resolved_at?: string | null;
            };
            /** @enum {string} */
            event: "alert.raised" | "alert.resolved" | "alert.test";
        };
        BulkItem: {
            body?: string | null;
            language?: string | null;
            metadata?: components["schemas"]["Metadata"] | null;
            tags?: components["schemas"]["Tags"] | null;
            to: string;
            type?: components["schemas"]["MessageType"] | null;
            variables?: components["schemas"]["Variables"] | null;
        };
        BulkSendRequest: {
            body?: string | null;
            from?: string | null;
            group_ids?: string[] | null;
            language?: string | null;
            messages?: components["schemas"]["BulkItem"][];
            metadata?: components["schemas"]["Metadata"] | null;
            name?: string | null;
            phone?: string | null;
            rate?: number | null;
            send_at?: string | null;
            sim?: number | null;
            tags?: components["schemas"]["Tags"] | null;
            template?: string | null;
            type?: components["schemas"]["MessageType"] | null;
        };
        BulkSendResponse: {
            accepted: number;
            batch_id: string;
            /** @default [] */
            rejected: components["schemas"]["RejectedItem"][];
        };
        /** @enum {string} */
        CampaignApiStatus: "draft" | "scheduled" | "sending" | "paused" | "done" | "cancelled";
        CampaignApiView: {
            audience: {
                /** @default [] */
                group_ids: string[];
                /** @default [] */
                messages: {
                    to: string;
                    /** @default {} */
                    variables: {
                        [key: string]: string;
                    };
                }[];
                /** @default [] */
                numbers: string[];
            };
            body: string;
            consent: boolean;
            created_at: string;
            cron?: string | null;
            exclude: {
                /** @default [] */
                group_ids: string[];
                no_reply_to_campaign_id?: string | null;
                recent_days?: number | null;
            };
            id: string;
            language?: string | null;
            /** @default [] */
            languages: string[];
            last_run_at?: string | null;
            name: string;
            next_run_at?: string | null;
            quiet_hours?: {
                end: string;
                start: string;
                timezone: string;
            } | null;
            rate: number;
            runs: number;
            sim?: number | null;
            status: components["schemas"]["CampaignApiStatus"];
            stop_footer?: string | null;
            tags: string[];
            timezone?: string | null;
            total: number;
            type: components["schemas"]["MessageType"];
        };
        CampaignAudienceRequest: {
            /** @default [] */
            group_ids?: string[];
            /** @default [] */
            messages?: {
                to: string;
                /** @default {} */
                variables?: {
                    [key: string]: string;
                };
            }[];
            /** @default [] */
            numbers?: string[];
        };
        CampaignControlRequest: {
            /** @enum {string} */
            status: "running" | "paused";
        };
        CampaignExcludeRequest: {
            /** @default [] */
            group_ids?: string[];
            no_reply_to_campaign_id?: string | null;
            recent_days?: number | null;
        };
        CampaignList: {
            data: components["schemas"]["CampaignApiView"][];
        };
        CampaignPreviewResponse: {
            excluded: {
                duplicate: number;
                group: number;
                recent: number;
                replied: number;
            };
            recipients: number;
        };
        CampaignQuietHours: {
            end: string;
            start: string;
            timezone: string;
        };
        CampaignRequest: {
            /**
             * @default {
             *       "group_ids": [],
             *       "numbers": [],
             *       "messages": []
             *     }
             */
            audience?: components["schemas"]["CampaignAudienceRequest"];
            /** @default  */
            body?: string;
            /** @default false */
            consent?: boolean;
            cron?: string | null;
            ends_at?: string | null;
            /**
             * @default {
             *       "group_ids": [],
             *       "recent_days": null,
             *       "no_reply_to_campaign_id": null
             *     }
             */
            exclude?: components["schemas"]["CampaignExcludeRequest"];
            from?: string | null;
            language?: string | null;
            max_runs?: number | null;
            name: string;
            phone?: string | null;
            quiet_hours?: components["schemas"]["CampaignQuietHours"] | null;
            /** @default 30 */
            rate?: number;
            send_at?: string | null;
            sim?: number | null;
            stop_footer?: string | null;
            /** @default [] */
            tags?: string[];
            template?: string;
            timezone?: string | null;
            /** @default marketing */
            type?: components["schemas"]["MessageType"];
        };
        CampaignResultsView: {
            awaiting: number;
            delivered: number;
            delivery_rate?: number | null;
            failed: number;
            opt_outs: number;
            parts: number;
            replies: number;
            runs: components["schemas"]["CampaignRunView"][];
            waiting: number;
        };
        CampaignRunView: {
            batch_id: string;
            created_at: string;
            delivered: number;
            failed: number;
            total: number;
        };
        CampaignSendResponse: {
            /** @default 0 */
            accepted: number;
            batch_id?: string | null;
            /** @default [] */
            rejected: components["schemas"]["RejectedItem"][];
            /** @enum {string} */
            status: "queued" | "scheduled";
        };
        CampaignUpdate: {
            audience?: components["schemas"]["CampaignAudienceRequest"];
            body?: string;
            consent?: boolean;
            cron?: string | null;
            ends_at?: string | null;
            exclude?: components["schemas"]["CampaignExcludeRequest"];
            from?: string | null;
            language?: string | null;
            max_runs?: number | null;
            name?: string;
            phone?: string | null;
            quiet_hours?: components["schemas"]["CampaignQuietHours"] | null;
            rate?: number;
            send_at?: string | null;
            sim?: number | null;
            stop_footer?: string | null;
            tags?: string[];
            template?: string;
            timezone?: string | null;
            type?: components["schemas"]["MessageType"];
        };
        Error: {
            error: string;
            message: string;
        };
        GroupApiView: {
            created_at: string;
            id: string;
            join_reply?: string | null;
            /** @default [] */
            keywords: string[];
            name: string;
            size: number;
        };
        GroupJoinedWebhookPayload: {
            contact_id: string;
            /** @constant */
            event: "group.joined";
            group_id: string;
            group_name: string;
            joined_at: string;
            keyword: string;
            message_id: string;
            phone: string;
            project_id: string;
        };
        /** @enum {string} */
        GroupJoinSource: "manual" | "import" | "keyword" | "api";
        GroupList: {
            data: components["schemas"]["GroupApiView"][];
        };
        GroupMemberInput: {
            fields?: {
                [key: string]: string;
            } | null;
            language?: string | null;
            name?: string | null;
            phone: string;
        };
        GroupMemberPage: {
            data: components["schemas"]["GroupMemberView"][];
            next_cursor?: string | null;
        };
        GroupMembersRequest: {
            members: components["schemas"]["GroupMemberInput"][];
        };
        GroupMembersResponse: {
            added: number;
            already: number;
            invalid: {
                index: number;
                phone: string;
            }[];
        };
        GroupMemberView: {
            contact_id: string;
            /** @default {} */
            fields: {
                [key: string]: string;
            };
            joined_at: string;
            name?: string | null;
            opted_out: boolean;
            phone: string;
            source: components["schemas"]["GroupJoinSource"];
        };
        GroupRequest: {
            join_reply?: string | null;
            keywords?: string[] | null;
            name: string;
        };
        GroupUpdate: {
            join_reply?: string | null;
            keywords?: string[] | null;
            name?: string;
        };
        InboundWebhookPayload: {
            body: string;
            /** @constant */
            event: "message.received";
            from: string;
            id: string;
            project_id?: string | null;
            received_at: string;
            sim?: number | null;
        };
        MessagePage: {
            data: components["schemas"]["MessageView"][];
            next_cursor?: string | null;
        };
        /** @enum {string} */
        MessageStatus: "queued" | "sending" | "sent" | "delivered" | "failed" | "cancelled";
        /** @enum {string} */
        MessageType: "otp" | "transactional" | "notification" | "marketing";
        MessageView: {
            batch_id?: string | null;
            delivered_at?: string | null;
            error?: string | null;
            id: string;
            language?: string | null;
            metadata?: {
                [key: string]: unknown;
            } | null;
            received_at: string;
            redacted?: boolean;
            scheduled_at?: string | null;
            segments: number;
            sent_at?: string | null;
            status: components["schemas"]["MessageStatus"];
            /** @default [] */
            tags: string[];
            to: string;
            /** @default transactional */
            type: components["schemas"]["MessageType"];
        };
        Metadata: {
            [key: string]: unknown;
        };
        /** @enum {string} */
        OtpFailure: "invalid" | "expired" | "too_many_attempts" | "already_used";
        OtpRequest: {
            body?: string | null;
            from?: string | null;
            language?: string | null;
            length?: number | null;
            max_wait?: number | null;
            phone?: string | null;
            sim?: number | null;
            template?: string | null;
            to: string;
            ttl?: number | null;
            when_offline?: ("wait" | "reject") | null;
        };
        OtpResponse: {
            expires_at: string;
            id: string;
            message_id: string;
            phone_online: boolean;
            to: string;
        };
        OtpVerifyRequest: {
            code: string;
            id: string;
        };
        OtpVerifyResponse: {
            reason?: components["schemas"]["OtpFailure"] | null;
            valid: boolean;
        };
        ProjectPhone: {
            id: string;
            name: string;
            /** @default [] */
            names: {
                label?: string | null;
                number?: string | null;
                slot: number;
            }[];
            online: boolean;
            /** @default [] */
            sims: number[];
        };
        ProjectStatus: {
            dashboard_url: string;
            name: string;
            phones: components["schemas"]["ProjectPhone"][];
            project: string;
            project_id: string;
            ready: boolean;
            workspace_id: string;
        };
        RejectedItem: {
            index: number;
            reason: string;
            to: string;
        };
        SchedulePage: {
            data: components["schemas"]["ScheduleView"][];
        };
        ScheduleRecipient: {
            to: string;
            variables?: components["schemas"]["Variables"] | null;
        };
        ScheduleRequest: {
            body?: string | null;
            cron: string;
            /** @default true */
            enabled?: boolean;
            ends_at?: string | null;
            from?: string | null;
            group_ids?: string[] | null;
            language?: string | null;
            max_runs?: number | null;
            messages?: components["schemas"]["ScheduleRecipient"][] | null;
            metadata?: components["schemas"]["Metadata"] | null;
            name?: string | null;
            phone?: string | null;
            rate?: number | null;
            sim?: number | null;
            tags?: components["schemas"]["Tags"] | null;
            template?: string | null;
            /** @default UTC */
            timezone?: string;
            to?: string | null;
            type?: components["schemas"]["MessageType"] | null;
            variables?: components["schemas"]["Variables"] | null;
        };
        ScheduleRunView: {
            accepted: number;
            at: string;
            batch_id?: string | null;
            error?: string | null;
            message_id?: string | null;
            rejected: number;
            /** @enum {string} */
            status: "sent" | "failed" | "skipped";
        };
        ScheduleUpdate: {
            body?: string | null;
            cron?: string | null;
            enabled?: boolean | null;
            ends_at?: string | null;
            language?: string | null;
            max_runs?: number | null;
            name?: string | null;
            template?: string | null;
            timezone?: string | null;
            type?: components["schemas"]["MessageType"] | null;
        };
        ScheduleView: {
            body?: string | null;
            created_at: string;
            cron: string;
            enabled: boolean;
            ends_at?: string | null;
            id: string;
            language?: string | null;
            last_run?: components["schemas"]["ScheduleRunView"] | null;
            last_run_at?: string | null;
            max_runs?: number | null;
            name: string;
            next_run_at?: string | null;
            recipients: {
                /** @default [] */
                group_ids: string[];
                numbers: number;
            };
            run_count: number;
            runs?: components["schemas"]["ScheduleRunView"][] | null;
            /** @default [] */
            tags: string[];
            template_id?: string | null;
            timezone: string;
            type?: components["schemas"]["MessageType"] | null;
        };
        SendMessageRequest: {
            body?: string | null;
            from?: string | null;
            language?: string | null;
            metadata?: components["schemas"]["Metadata"] | null;
            phone?: string | null;
            send_at?: string | null;
            sim?: number | null;
            tags?: components["schemas"]["Tags"] | null;
            template?: string | null;
            to: string;
            type?: components["schemas"]["MessageType"] | null;
            variables?: components["schemas"]["Variables"] | null;
        };
        StatusWebhookPayload: {
            batch_id?: string | null;
            delivered_at?: string | null;
            error?: string | null;
            /**
             * @default message.status
             * @constant
             */
            event: "message.status";
            id: string;
            metadata?: {
                [key: string]: unknown;
            } | null;
            project_id?: string | null;
            segments: number;
            sent_at?: string | null;
            status: components["schemas"]["MessageStatus"];
            /** @default [] */
            tags: string[];
            to: string;
            /** @default transactional */
            type: components["schemas"]["MessageType"];
        };
        Tags: string[];
        Variables: {
            [key: string]: string | number | boolean;
        };
    };
    responses: {
        /** @description Invalid request (`invalid_request`, …). */
        BadRequest: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description No such project, message or schedule. */
        NotFound: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description `too_many_requests` (this key's requests a minute), `rate_limited`, `daily_limit_reached`, `monthly_limit_reached` or `too_many_otp_requests`. */
        TooManyRequests: {
            headers: {
                /** @description Seconds until trying again makes sense. */
                "Retry-After"?: number;
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Missing or wrong API key. */
        Unauthorized: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
    };
    parameters: {
        /** @description The project's slug. */
        Project: string;
    };
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    listCampaigns: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description All of them. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignList"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    createCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CampaignRequest"];
            };
        };
        responses: {
            /** @description Created, as a draft. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignApiView"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Campaign id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The campaign. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignApiView"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    deleteCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Campaign id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Deleted. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    updateCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Campaign id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CampaignUpdate"];
            };
        };
        responses: {
            /** @description The updated campaign. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignApiView"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    cancelCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Campaign id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The campaign. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignApiView"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    controlCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Campaign id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CampaignControlRequest"];
            };
        };
        responses: {
            /** @description The campaign. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignApiView"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    previewCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Campaign id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The count, and what each rule took out. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignPreviewResponse"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    campaignResults: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Campaign id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The results. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResultsView"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    sendCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Campaign id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Started. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignSendResponse"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    listGroups: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description All of them. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GroupList"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    createGroup: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GroupRequest"];
            };
        };
        responses: {
            /** @description Created. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GroupApiView"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getGroup: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Group id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The group. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GroupApiView"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    deleteGroup: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Group id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Deleted. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    updateGroup: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Group id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GroupUpdate"];
            };
        };
        responses: {
            /** @description The updated group. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GroupApiView"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    listGroupMembers: {
        parameters: {
            query?: {
                /** @description next_cursor from the previous page. */
                cursor?: string;
                /** @description 1-200, default 50. */
                limit?: number;
            };
            header?: never;
            path: {
                /** @description Group id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description One page. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GroupMemberPage"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    addGroupMembers: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Group id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GroupMembersRequest"];
            };
        };
        responses: {
            /** @description How many were added. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GroupMembersResponse"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    removeGroupMember: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Group id. */
                id: string;
                /** @description The number, URL-encoded (`%2B14155550123`). */
                phone: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Removed. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    listMessages: {
        parameters: {
            query?: {
                /** @description Only this batch. */
                batch_id?: string;
                /** @description `next_cursor` from the previous page. */
                cursor?: string;
                /** @description Received at or after (ISO 8601). */
                from?: string;
                /** @description Page size. */
                limit?: number;
                /** @description Only this status. */
                status?: components["schemas"]["MessageStatus"];
                /** @description Only messages with this tag. */
                tag?: string;
                /** @description Recipient number, or part of it. */
                to?: string;
                /** @description Only this type. */
                type?: components["schemas"]["MessageType"];
                /** @description Received before (ISO 8601). */
                until?: string;
            };
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description One page. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessagePage"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    sendMessage: {
        parameters: {
            query?: never;
            header?: {
                /** @description Repeating a request with the same key returns the first message instead of sending again. */
                "Idempotency-Key"?: string;
            };
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SendMessageRequest"];
            };
        };
        responses: {
            /** @description Queued for the phone. */
            202: {
                headers: {
                    /** @description `true` when this is a replay of an earlier request. */
                    "Idempotent-Replayed"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageView"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getMessage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Message id (`msg_…`). */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The message. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageView"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    cancelMessage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Message id (`msg_…`). */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The cancelled message. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageView"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    sendBulk: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkSendRequest"];
            };
        };
        responses: {
            /** @description Batch queued. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkSendResponse"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    sendOtp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OtpRequest"];
            };
        };
        responses: {
            /** @description Code sent (or waiting for a phone: see `phone_online`). */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OtpResponse"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            /** @description `country_not_allowed`: the project sends codes only to the countries it lists. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            /** @description `no_phone_online`: `when_offline` is `reject` (or the project is set to it) and no phone that could send it is online. Nothing was sent. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    verifyOtp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OtpVerifyRequest"];
            };
        };
        responses: {
            /** @description Whether the code is right, and why not. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OtpVerifyResponse"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    listSchedules: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description All of them. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchedulePage"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    createSchedule: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ScheduleRequest"];
            };
        };
        responses: {
            /** @description Created. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ScheduleView"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getSchedule: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Schedule id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The schedule. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ScheduleView"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    deleteSchedule: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Schedule id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Deleted. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    updateSchedule: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Schedule id. */
                id: string;
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ScheduleUpdate"];
            };
        };
        responses: {
            /** @description The updated schedule. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ScheduleView"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The project's slug. */
                project: components["parameters"]["Project"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The status. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProjectStatus"];
                };
            };
            400: components["responses"]["BadRequest"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
        };
    };
}
