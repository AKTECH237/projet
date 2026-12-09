import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model MessageChatbot
 *
 */
export type MessageChatbotModel = runtime.Types.Result.DefaultSelection<Prisma.$MessageChatbotPayload>;
export type AggregateMessageChatbot = {
    _count: MessageChatbotCountAggregateOutputType | null;
    _min: MessageChatbotMinAggregateOutputType | null;
    _max: MessageChatbotMaxAggregateOutputType | null;
};
export type MessageChatbotMinAggregateOutputType = {
    id: string | null;
    expediteur: $Enums.ExpediteurChatbot | null;
    contenu: string | null;
    createdAt: Date | null;
    sessionId: string | null;
};
export type MessageChatbotMaxAggregateOutputType = {
    id: string | null;
    expediteur: $Enums.ExpediteurChatbot | null;
    contenu: string | null;
    createdAt: Date | null;
    sessionId: string | null;
};
export type MessageChatbotCountAggregateOutputType = {
    id: number;
    expediteur: number;
    contenu: number;
    createdAt: number;
    sessionId: number;
    _all: number;
};
export type MessageChatbotMinAggregateInputType = {
    id?: true;
    expediteur?: true;
    contenu?: true;
    createdAt?: true;
    sessionId?: true;
};
export type MessageChatbotMaxAggregateInputType = {
    id?: true;
    expediteur?: true;
    contenu?: true;
    createdAt?: true;
    sessionId?: true;
};
export type MessageChatbotCountAggregateInputType = {
    id?: true;
    expediteur?: true;
    contenu?: true;
    createdAt?: true;
    sessionId?: true;
    _all?: true;
};
export type MessageChatbotAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MessageChatbot to aggregate.
     */
    where?: Prisma.MessageChatbotWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MessageChatbots to fetch.
     */
    orderBy?: Prisma.MessageChatbotOrderByWithRelationInput | Prisma.MessageChatbotOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MessageChatbotWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MessageChatbots from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MessageChatbots.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MessageChatbots
    **/
    _count?: true | MessageChatbotCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MessageChatbotMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MessageChatbotMaxAggregateInputType;
};
export type GetMessageChatbotAggregateType<T extends MessageChatbotAggregateArgs> = {
    [P in keyof T & keyof AggregateMessageChatbot]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMessageChatbot[P]> : Prisma.GetScalarType<T[P], AggregateMessageChatbot[P]>;
};
export type MessageChatbotGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MessageChatbotWhereInput;
    orderBy?: Prisma.MessageChatbotOrderByWithAggregationInput | Prisma.MessageChatbotOrderByWithAggregationInput[];
    by: Prisma.MessageChatbotScalarFieldEnum[] | Prisma.MessageChatbotScalarFieldEnum;
    having?: Prisma.MessageChatbotScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MessageChatbotCountAggregateInputType | true;
    _min?: MessageChatbotMinAggregateInputType;
    _max?: MessageChatbotMaxAggregateInputType;
};
export type MessageChatbotGroupByOutputType = {
    id: string;
    expediteur: $Enums.ExpediteurChatbot;
    contenu: string;
    createdAt: Date;
    sessionId: string;
    _count: MessageChatbotCountAggregateOutputType | null;
    _min: MessageChatbotMinAggregateOutputType | null;
    _max: MessageChatbotMaxAggregateOutputType | null;
};
export type GetMessageChatbotGroupByPayload<T extends MessageChatbotGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MessageChatbotGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MessageChatbotGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MessageChatbotGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MessageChatbotGroupByOutputType[P]>;
}>>;
export type MessageChatbotWhereInput = {
    AND?: Prisma.MessageChatbotWhereInput | Prisma.MessageChatbotWhereInput[];
    OR?: Prisma.MessageChatbotWhereInput[];
    NOT?: Prisma.MessageChatbotWhereInput | Prisma.MessageChatbotWhereInput[];
    id?: Prisma.StringFilter<"MessageChatbot"> | string;
    expediteur?: Prisma.EnumExpediteurChatbotFilter<"MessageChatbot"> | $Enums.ExpediteurChatbot;
    contenu?: Prisma.StringFilter<"MessageChatbot"> | string;
    createdAt?: Prisma.DateTimeFilter<"MessageChatbot"> | Date | string;
    sessionId?: Prisma.StringFilter<"MessageChatbot"> | string;
    session?: Prisma.XOR<Prisma.SessionChatbotScalarRelationFilter, Prisma.SessionChatbotWhereInput>;
};
export type MessageChatbotOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    expediteur?: Prisma.SortOrder;
    contenu?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    session?: Prisma.SessionChatbotOrderByWithRelationInput;
};
export type MessageChatbotWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.MessageChatbotWhereInput | Prisma.MessageChatbotWhereInput[];
    OR?: Prisma.MessageChatbotWhereInput[];
    NOT?: Prisma.MessageChatbotWhereInput | Prisma.MessageChatbotWhereInput[];
    expediteur?: Prisma.EnumExpediteurChatbotFilter<"MessageChatbot"> | $Enums.ExpediteurChatbot;
    contenu?: Prisma.StringFilter<"MessageChatbot"> | string;
    createdAt?: Prisma.DateTimeFilter<"MessageChatbot"> | Date | string;
    sessionId?: Prisma.StringFilter<"MessageChatbot"> | string;
    session?: Prisma.XOR<Prisma.SessionChatbotScalarRelationFilter, Prisma.SessionChatbotWhereInput>;
}, "id">;
export type MessageChatbotOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    expediteur?: Prisma.SortOrder;
    contenu?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    _count?: Prisma.MessageChatbotCountOrderByAggregateInput;
    _max?: Prisma.MessageChatbotMaxOrderByAggregateInput;
    _min?: Prisma.MessageChatbotMinOrderByAggregateInput;
};
export type MessageChatbotScalarWhereWithAggregatesInput = {
    AND?: Prisma.MessageChatbotScalarWhereWithAggregatesInput | Prisma.MessageChatbotScalarWhereWithAggregatesInput[];
    OR?: Prisma.MessageChatbotScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MessageChatbotScalarWhereWithAggregatesInput | Prisma.MessageChatbotScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"MessageChatbot"> | string;
    expediteur?: Prisma.EnumExpediteurChatbotWithAggregatesFilter<"MessageChatbot"> | $Enums.ExpediteurChatbot;
    contenu?: Prisma.StringWithAggregatesFilter<"MessageChatbot"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"MessageChatbot"> | Date | string;
    sessionId?: Prisma.StringWithAggregatesFilter<"MessageChatbot"> | string;
};
export type MessageChatbotCreateInput = {
    id?: string;
    expediteur: $Enums.ExpediteurChatbot;
    contenu: string;
    createdAt?: Date | string;
    session: Prisma.SessionChatbotCreateNestedOneWithoutMessagesInput;
};
export type MessageChatbotUncheckedCreateInput = {
    id?: string;
    expediteur: $Enums.ExpediteurChatbot;
    contenu: string;
    createdAt?: Date | string;
    sessionId: string;
};
export type MessageChatbotUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expediteur?: Prisma.EnumExpediteurChatbotFieldUpdateOperationsInput | $Enums.ExpediteurChatbot;
    contenu?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    session?: Prisma.SessionChatbotUpdateOneRequiredWithoutMessagesNestedInput;
};
export type MessageChatbotUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expediteur?: Prisma.EnumExpediteurChatbotFieldUpdateOperationsInput | $Enums.ExpediteurChatbot;
    contenu?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessionId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MessageChatbotCreateManyInput = {
    id?: string;
    expediteur: $Enums.ExpediteurChatbot;
    contenu: string;
    createdAt?: Date | string;
    sessionId: string;
};
export type MessageChatbotUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expediteur?: Prisma.EnumExpediteurChatbotFieldUpdateOperationsInput | $Enums.ExpediteurChatbot;
    contenu?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MessageChatbotUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expediteur?: Prisma.EnumExpediteurChatbotFieldUpdateOperationsInput | $Enums.ExpediteurChatbot;
    contenu?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessionId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MessageChatbotListRelationFilter = {
    every?: Prisma.MessageChatbotWhereInput;
    some?: Prisma.MessageChatbotWhereInput;
    none?: Prisma.MessageChatbotWhereInput;
};
export type MessageChatbotOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MessageChatbotCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    expediteur?: Prisma.SortOrder;
    contenu?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
};
export type MessageChatbotMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    expediteur?: Prisma.SortOrder;
    contenu?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
};
export type MessageChatbotMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    expediteur?: Prisma.SortOrder;
    contenu?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
};
export type MessageChatbotCreateNestedManyWithoutSessionInput = {
    create?: Prisma.XOR<Prisma.MessageChatbotCreateWithoutSessionInput, Prisma.MessageChatbotUncheckedCreateWithoutSessionInput> | Prisma.MessageChatbotCreateWithoutSessionInput[] | Prisma.MessageChatbotUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.MessageChatbotCreateOrConnectWithoutSessionInput | Prisma.MessageChatbotCreateOrConnectWithoutSessionInput[];
    createMany?: Prisma.MessageChatbotCreateManySessionInputEnvelope;
    connect?: Prisma.MessageChatbotWhereUniqueInput | Prisma.MessageChatbotWhereUniqueInput[];
};
export type MessageChatbotUncheckedCreateNestedManyWithoutSessionInput = {
    create?: Prisma.XOR<Prisma.MessageChatbotCreateWithoutSessionInput, Prisma.MessageChatbotUncheckedCreateWithoutSessionInput> | Prisma.MessageChatbotCreateWithoutSessionInput[] | Prisma.MessageChatbotUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.MessageChatbotCreateOrConnectWithoutSessionInput | Prisma.MessageChatbotCreateOrConnectWithoutSessionInput[];
    createMany?: Prisma.MessageChatbotCreateManySessionInputEnvelope;
    connect?: Prisma.MessageChatbotWhereUniqueInput | Prisma.MessageChatbotWhereUniqueInput[];
};
export type MessageChatbotUpdateManyWithoutSessionNestedInput = {
    create?: Prisma.XOR<Prisma.MessageChatbotCreateWithoutSessionInput, Prisma.MessageChatbotUncheckedCreateWithoutSessionInput> | Prisma.MessageChatbotCreateWithoutSessionInput[] | Prisma.MessageChatbotUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.MessageChatbotCreateOrConnectWithoutSessionInput | Prisma.MessageChatbotCreateOrConnectWithoutSessionInput[];
    upsert?: Prisma.MessageChatbotUpsertWithWhereUniqueWithoutSessionInput | Prisma.MessageChatbotUpsertWithWhereUniqueWithoutSessionInput[];
    createMany?: Prisma.MessageChatbotCreateManySessionInputEnvelope;
    set?: Prisma.MessageChatbotWhereUniqueInput | Prisma.MessageChatbotWhereUniqueInput[];
    disconnect?: Prisma.MessageChatbotWhereUniqueInput | Prisma.MessageChatbotWhereUniqueInput[];
    delete?: Prisma.MessageChatbotWhereUniqueInput | Prisma.MessageChatbotWhereUniqueInput[];
    connect?: Prisma.MessageChatbotWhereUniqueInput | Prisma.MessageChatbotWhereUniqueInput[];
    update?: Prisma.MessageChatbotUpdateWithWhereUniqueWithoutSessionInput | Prisma.MessageChatbotUpdateWithWhereUniqueWithoutSessionInput[];
    updateMany?: Prisma.MessageChatbotUpdateManyWithWhereWithoutSessionInput | Prisma.MessageChatbotUpdateManyWithWhereWithoutSessionInput[];
    deleteMany?: Prisma.MessageChatbotScalarWhereInput | Prisma.MessageChatbotScalarWhereInput[];
};
export type MessageChatbotUncheckedUpdateManyWithoutSessionNestedInput = {
    create?: Prisma.XOR<Prisma.MessageChatbotCreateWithoutSessionInput, Prisma.MessageChatbotUncheckedCreateWithoutSessionInput> | Prisma.MessageChatbotCreateWithoutSessionInput[] | Prisma.MessageChatbotUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.MessageChatbotCreateOrConnectWithoutSessionInput | Prisma.MessageChatbotCreateOrConnectWithoutSessionInput[];
    upsert?: Prisma.MessageChatbotUpsertWithWhereUniqueWithoutSessionInput | Prisma.MessageChatbotUpsertWithWhereUniqueWithoutSessionInput[];
    createMany?: Prisma.MessageChatbotCreateManySessionInputEnvelope;
    set?: Prisma.MessageChatbotWhereUniqueInput | Prisma.MessageChatbotWhereUniqueInput[];
    disconnect?: Prisma.MessageChatbotWhereUniqueInput | Prisma.MessageChatbotWhereUniqueInput[];
    delete?: Prisma.MessageChatbotWhereUniqueInput | Prisma.MessageChatbotWhereUniqueInput[];
    connect?: Prisma.MessageChatbotWhereUniqueInput | Prisma.MessageChatbotWhereUniqueInput[];
    update?: Prisma.MessageChatbotUpdateWithWhereUniqueWithoutSessionInput | Prisma.MessageChatbotUpdateWithWhereUniqueWithoutSessionInput[];
    updateMany?: Prisma.MessageChatbotUpdateManyWithWhereWithoutSessionInput | Prisma.MessageChatbotUpdateManyWithWhereWithoutSessionInput[];
    deleteMany?: Prisma.MessageChatbotScalarWhereInput | Prisma.MessageChatbotScalarWhereInput[];
};
export type EnumExpediteurChatbotFieldUpdateOperationsInput = {
    set?: $Enums.ExpediteurChatbot;
};
export type MessageChatbotCreateWithoutSessionInput = {
    id?: string;
    expediteur: $Enums.ExpediteurChatbot;
    contenu: string;
    createdAt?: Date | string;
};
export type MessageChatbotUncheckedCreateWithoutSessionInput = {
    id?: string;
    expediteur: $Enums.ExpediteurChatbot;
    contenu: string;
    createdAt?: Date | string;
};
export type MessageChatbotCreateOrConnectWithoutSessionInput = {
    where: Prisma.MessageChatbotWhereUniqueInput;
    create: Prisma.XOR<Prisma.MessageChatbotCreateWithoutSessionInput, Prisma.MessageChatbotUncheckedCreateWithoutSessionInput>;
};
export type MessageChatbotCreateManySessionInputEnvelope = {
    data: Prisma.MessageChatbotCreateManySessionInput | Prisma.MessageChatbotCreateManySessionInput[];
    skipDuplicates?: boolean;
};
export type MessageChatbotUpsertWithWhereUniqueWithoutSessionInput = {
    where: Prisma.MessageChatbotWhereUniqueInput;
    update: Prisma.XOR<Prisma.MessageChatbotUpdateWithoutSessionInput, Prisma.MessageChatbotUncheckedUpdateWithoutSessionInput>;
    create: Prisma.XOR<Prisma.MessageChatbotCreateWithoutSessionInput, Prisma.MessageChatbotUncheckedCreateWithoutSessionInput>;
};
export type MessageChatbotUpdateWithWhereUniqueWithoutSessionInput = {
    where: Prisma.MessageChatbotWhereUniqueInput;
    data: Prisma.XOR<Prisma.MessageChatbotUpdateWithoutSessionInput, Prisma.MessageChatbotUncheckedUpdateWithoutSessionInput>;
};
export type MessageChatbotUpdateManyWithWhereWithoutSessionInput = {
    where: Prisma.MessageChatbotScalarWhereInput;
    data: Prisma.XOR<Prisma.MessageChatbotUpdateManyMutationInput, Prisma.MessageChatbotUncheckedUpdateManyWithoutSessionInput>;
};
export type MessageChatbotScalarWhereInput = {
    AND?: Prisma.MessageChatbotScalarWhereInput | Prisma.MessageChatbotScalarWhereInput[];
    OR?: Prisma.MessageChatbotScalarWhereInput[];
    NOT?: Prisma.MessageChatbotScalarWhereInput | Prisma.MessageChatbotScalarWhereInput[];
    id?: Prisma.StringFilter<"MessageChatbot"> | string;
    expediteur?: Prisma.EnumExpediteurChatbotFilter<"MessageChatbot"> | $Enums.ExpediteurChatbot;
    contenu?: Prisma.StringFilter<"MessageChatbot"> | string;
    createdAt?: Prisma.DateTimeFilter<"MessageChatbot"> | Date | string;
    sessionId?: Prisma.StringFilter<"MessageChatbot"> | string;
};
export type MessageChatbotCreateManySessionInput = {
    id?: string;
    expediteur: $Enums.ExpediteurChatbot;
    contenu: string;
    createdAt?: Date | string;
};
export type MessageChatbotUpdateWithoutSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expediteur?: Prisma.EnumExpediteurChatbotFieldUpdateOperationsInput | $Enums.ExpediteurChatbot;
    contenu?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MessageChatbotUncheckedUpdateWithoutSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expediteur?: Prisma.EnumExpediteurChatbotFieldUpdateOperationsInput | $Enums.ExpediteurChatbot;
    contenu?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MessageChatbotUncheckedUpdateManyWithoutSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expediteur?: Prisma.EnumExpediteurChatbotFieldUpdateOperationsInput | $Enums.ExpediteurChatbot;
    contenu?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MessageChatbotSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    expediteur?: boolean;
    contenu?: boolean;
    createdAt?: boolean;
    sessionId?: boolean;
    session?: boolean | Prisma.SessionChatbotDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["messageChatbot"]>;
export type MessageChatbotSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    expediteur?: boolean;
    contenu?: boolean;
    createdAt?: boolean;
    sessionId?: boolean;
    session?: boolean | Prisma.SessionChatbotDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["messageChatbot"]>;
export type MessageChatbotSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    expediteur?: boolean;
    contenu?: boolean;
    createdAt?: boolean;
    sessionId?: boolean;
    session?: boolean | Prisma.SessionChatbotDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["messageChatbot"]>;
export type MessageChatbotSelectScalar = {
    id?: boolean;
    expediteur?: boolean;
    contenu?: boolean;
    createdAt?: boolean;
    sessionId?: boolean;
};
export type MessageChatbotOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "expediteur" | "contenu" | "createdAt" | "sessionId", ExtArgs["result"]["messageChatbot"]>;
export type MessageChatbotInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session?: boolean | Prisma.SessionChatbotDefaultArgs<ExtArgs>;
};
export type MessageChatbotIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session?: boolean | Prisma.SessionChatbotDefaultArgs<ExtArgs>;
};
export type MessageChatbotIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session?: boolean | Prisma.SessionChatbotDefaultArgs<ExtArgs>;
};
export type $MessageChatbotPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MessageChatbot";
    objects: {
        session: Prisma.$SessionChatbotPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        expediteur: $Enums.ExpediteurChatbot;
        contenu: string;
        createdAt: Date;
        sessionId: string;
    }, ExtArgs["result"]["messageChatbot"]>;
    composites: {};
};
export type MessageChatbotGetPayload<S extends boolean | null | undefined | MessageChatbotDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MessageChatbotPayload, S>;
export type MessageChatbotCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MessageChatbotFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MessageChatbotCountAggregateInputType | true;
};
export interface MessageChatbotDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MessageChatbot'];
        meta: {
            name: 'MessageChatbot';
        };
    };
    /**
     * Find zero or one MessageChatbot that matches the filter.
     * @param {MessageChatbotFindUniqueArgs} args - Arguments to find a MessageChatbot
     * @example
     * // Get one MessageChatbot
     * const messageChatbot = await prisma.messageChatbot.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MessageChatbotFindUniqueArgs>(args: Prisma.SelectSubset<T, MessageChatbotFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MessageChatbotClient<runtime.Types.Result.GetResult<Prisma.$MessageChatbotPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one MessageChatbot that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MessageChatbotFindUniqueOrThrowArgs} args - Arguments to find a MessageChatbot
     * @example
     * // Get one MessageChatbot
     * const messageChatbot = await prisma.messageChatbot.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MessageChatbotFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MessageChatbotFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MessageChatbotClient<runtime.Types.Result.GetResult<Prisma.$MessageChatbotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MessageChatbot that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageChatbotFindFirstArgs} args - Arguments to find a MessageChatbot
     * @example
     * // Get one MessageChatbot
     * const messageChatbot = await prisma.messageChatbot.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MessageChatbotFindFirstArgs>(args?: Prisma.SelectSubset<T, MessageChatbotFindFirstArgs<ExtArgs>>): Prisma.Prisma__MessageChatbotClient<runtime.Types.Result.GetResult<Prisma.$MessageChatbotPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MessageChatbot that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageChatbotFindFirstOrThrowArgs} args - Arguments to find a MessageChatbot
     * @example
     * // Get one MessageChatbot
     * const messageChatbot = await prisma.messageChatbot.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MessageChatbotFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MessageChatbotFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MessageChatbotClient<runtime.Types.Result.GetResult<Prisma.$MessageChatbotPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more MessageChatbots that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageChatbotFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MessageChatbots
     * const messageChatbots = await prisma.messageChatbot.findMany()
     *
     * // Get first 10 MessageChatbots
     * const messageChatbots = await prisma.messageChatbot.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const messageChatbotWithIdOnly = await prisma.messageChatbot.findMany({ select: { id: true } })
     *
     */
    findMany<T extends MessageChatbotFindManyArgs>(args?: Prisma.SelectSubset<T, MessageChatbotFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MessageChatbotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a MessageChatbot.
     * @param {MessageChatbotCreateArgs} args - Arguments to create a MessageChatbot.
     * @example
     * // Create one MessageChatbot
     * const MessageChatbot = await prisma.messageChatbot.create({
     *   data: {
     *     // ... data to create a MessageChatbot
     *   }
     * })
     *
     */
    create<T extends MessageChatbotCreateArgs>(args: Prisma.SelectSubset<T, MessageChatbotCreateArgs<ExtArgs>>): Prisma.Prisma__MessageChatbotClient<runtime.Types.Result.GetResult<Prisma.$MessageChatbotPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many MessageChatbots.
     * @param {MessageChatbotCreateManyArgs} args - Arguments to create many MessageChatbots.
     * @example
     * // Create many MessageChatbots
     * const messageChatbot = await prisma.messageChatbot.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MessageChatbotCreateManyArgs>(args?: Prisma.SelectSubset<T, MessageChatbotCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many MessageChatbots and returns the data saved in the database.
     * @param {MessageChatbotCreateManyAndReturnArgs} args - Arguments to create many MessageChatbots.
     * @example
     * // Create many MessageChatbots
     * const messageChatbot = await prisma.messageChatbot.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many MessageChatbots and only return the `id`
     * const messageChatbotWithIdOnly = await prisma.messageChatbot.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends MessageChatbotCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MessageChatbotCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MessageChatbotPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a MessageChatbot.
     * @param {MessageChatbotDeleteArgs} args - Arguments to delete one MessageChatbot.
     * @example
     * // Delete one MessageChatbot
     * const MessageChatbot = await prisma.messageChatbot.delete({
     *   where: {
     *     // ... filter to delete one MessageChatbot
     *   }
     * })
     *
     */
    delete<T extends MessageChatbotDeleteArgs>(args: Prisma.SelectSubset<T, MessageChatbotDeleteArgs<ExtArgs>>): Prisma.Prisma__MessageChatbotClient<runtime.Types.Result.GetResult<Prisma.$MessageChatbotPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one MessageChatbot.
     * @param {MessageChatbotUpdateArgs} args - Arguments to update one MessageChatbot.
     * @example
     * // Update one MessageChatbot
     * const messageChatbot = await prisma.messageChatbot.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MessageChatbotUpdateArgs>(args: Prisma.SelectSubset<T, MessageChatbotUpdateArgs<ExtArgs>>): Prisma.Prisma__MessageChatbotClient<runtime.Types.Result.GetResult<Prisma.$MessageChatbotPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more MessageChatbots.
     * @param {MessageChatbotDeleteManyArgs} args - Arguments to filter MessageChatbots to delete.
     * @example
     * // Delete a few MessageChatbots
     * const { count } = await prisma.messageChatbot.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MessageChatbotDeleteManyArgs>(args?: Prisma.SelectSubset<T, MessageChatbotDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MessageChatbots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageChatbotUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MessageChatbots
     * const messageChatbot = await prisma.messageChatbot.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MessageChatbotUpdateManyArgs>(args: Prisma.SelectSubset<T, MessageChatbotUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MessageChatbots and returns the data updated in the database.
     * @param {MessageChatbotUpdateManyAndReturnArgs} args - Arguments to update many MessageChatbots.
     * @example
     * // Update many MessageChatbots
     * const messageChatbot = await prisma.messageChatbot.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more MessageChatbots and only return the `id`
     * const messageChatbotWithIdOnly = await prisma.messageChatbot.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends MessageChatbotUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MessageChatbotUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MessageChatbotPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one MessageChatbot.
     * @param {MessageChatbotUpsertArgs} args - Arguments to update or create a MessageChatbot.
     * @example
     * // Update or create a MessageChatbot
     * const messageChatbot = await prisma.messageChatbot.upsert({
     *   create: {
     *     // ... data to create a MessageChatbot
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MessageChatbot we want to update
     *   }
     * })
     */
    upsert<T extends MessageChatbotUpsertArgs>(args: Prisma.SelectSubset<T, MessageChatbotUpsertArgs<ExtArgs>>): Prisma.Prisma__MessageChatbotClient<runtime.Types.Result.GetResult<Prisma.$MessageChatbotPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of MessageChatbots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageChatbotCountArgs} args - Arguments to filter MessageChatbots to count.
     * @example
     * // Count the number of MessageChatbots
     * const count = await prisma.messageChatbot.count({
     *   where: {
     *     // ... the filter for the MessageChatbots we want to count
     *   }
     * })
    **/
    count<T extends MessageChatbotCountArgs>(args?: Prisma.Subset<T, MessageChatbotCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MessageChatbotCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a MessageChatbot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageChatbotAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MessageChatbotAggregateArgs>(args: Prisma.Subset<T, MessageChatbotAggregateArgs>): Prisma.PrismaPromise<GetMessageChatbotAggregateType<T>>;
    /**
     * Group by MessageChatbot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageChatbotGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends MessageChatbotGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MessageChatbotGroupByArgs['orderBy'];
    } : {
        orderBy?: MessageChatbotGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MessageChatbotGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMessageChatbotGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the MessageChatbot model
     */
    readonly fields: MessageChatbotFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for MessageChatbot.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MessageChatbotClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    session<T extends Prisma.SessionChatbotDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SessionChatbotDefaultArgs<ExtArgs>>): Prisma.Prisma__SessionChatbotClient<runtime.Types.Result.GetResult<Prisma.$SessionChatbotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the MessageChatbot model
 */
export interface MessageChatbotFieldRefs {
    readonly id: Prisma.FieldRef<"MessageChatbot", 'String'>;
    readonly expediteur: Prisma.FieldRef<"MessageChatbot", 'ExpediteurChatbot'>;
    readonly contenu: Prisma.FieldRef<"MessageChatbot", 'String'>;
    readonly createdAt: Prisma.FieldRef<"MessageChatbot", 'DateTime'>;
    readonly sessionId: Prisma.FieldRef<"MessageChatbot", 'String'>;
}
/**
 * MessageChatbot findUnique
 */
export type MessageChatbotFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageChatbot
     */
    select?: Prisma.MessageChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MessageChatbot
     */
    omit?: Prisma.MessageChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MessageChatbotInclude<ExtArgs> | null;
    /**
     * Filter, which MessageChatbot to fetch.
     */
    where: Prisma.MessageChatbotWhereUniqueInput;
};
/**
 * MessageChatbot findUniqueOrThrow
 */
export type MessageChatbotFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageChatbot
     */
    select?: Prisma.MessageChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MessageChatbot
     */
    omit?: Prisma.MessageChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MessageChatbotInclude<ExtArgs> | null;
    /**
     * Filter, which MessageChatbot to fetch.
     */
    where: Prisma.MessageChatbotWhereUniqueInput;
};
/**
 * MessageChatbot findFirst
 */
export type MessageChatbotFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageChatbot
     */
    select?: Prisma.MessageChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MessageChatbot
     */
    omit?: Prisma.MessageChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MessageChatbotInclude<ExtArgs> | null;
    /**
     * Filter, which MessageChatbot to fetch.
     */
    where?: Prisma.MessageChatbotWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MessageChatbots to fetch.
     */
    orderBy?: Prisma.MessageChatbotOrderByWithRelationInput | Prisma.MessageChatbotOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MessageChatbots.
     */
    cursor?: Prisma.MessageChatbotWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MessageChatbots from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MessageChatbots.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MessageChatbots.
     */
    distinct?: Prisma.MessageChatbotScalarFieldEnum | Prisma.MessageChatbotScalarFieldEnum[];
};
/**
 * MessageChatbot findFirstOrThrow
 */
export type MessageChatbotFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageChatbot
     */
    select?: Prisma.MessageChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MessageChatbot
     */
    omit?: Prisma.MessageChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MessageChatbotInclude<ExtArgs> | null;
    /**
     * Filter, which MessageChatbot to fetch.
     */
    where?: Prisma.MessageChatbotWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MessageChatbots to fetch.
     */
    orderBy?: Prisma.MessageChatbotOrderByWithRelationInput | Prisma.MessageChatbotOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MessageChatbots.
     */
    cursor?: Prisma.MessageChatbotWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MessageChatbots from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MessageChatbots.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MessageChatbots.
     */
    distinct?: Prisma.MessageChatbotScalarFieldEnum | Prisma.MessageChatbotScalarFieldEnum[];
};
/**
 * MessageChatbot findMany
 */
export type MessageChatbotFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageChatbot
     */
    select?: Prisma.MessageChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MessageChatbot
     */
    omit?: Prisma.MessageChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MessageChatbotInclude<ExtArgs> | null;
    /**
     * Filter, which MessageChatbots to fetch.
     */
    where?: Prisma.MessageChatbotWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MessageChatbots to fetch.
     */
    orderBy?: Prisma.MessageChatbotOrderByWithRelationInput | Prisma.MessageChatbotOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MessageChatbots.
     */
    cursor?: Prisma.MessageChatbotWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MessageChatbots from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MessageChatbots.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MessageChatbots.
     */
    distinct?: Prisma.MessageChatbotScalarFieldEnum | Prisma.MessageChatbotScalarFieldEnum[];
};
/**
 * MessageChatbot create
 */
export type MessageChatbotCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageChatbot
     */
    select?: Prisma.MessageChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MessageChatbot
     */
    omit?: Prisma.MessageChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MessageChatbotInclude<ExtArgs> | null;
    /**
     * The data needed to create a MessageChatbot.
     */
    data: Prisma.XOR<Prisma.MessageChatbotCreateInput, Prisma.MessageChatbotUncheckedCreateInput>;
};
/**
 * MessageChatbot createMany
 */
export type MessageChatbotCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many MessageChatbots.
     */
    data: Prisma.MessageChatbotCreateManyInput | Prisma.MessageChatbotCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MessageChatbot createManyAndReturn
 */
export type MessageChatbotCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageChatbot
     */
    select?: Prisma.MessageChatbotSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MessageChatbot
     */
    omit?: Prisma.MessageChatbotOmit<ExtArgs> | null;
    /**
     * The data used to create many MessageChatbots.
     */
    data: Prisma.MessageChatbotCreateManyInput | Prisma.MessageChatbotCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MessageChatbotIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * MessageChatbot update
 */
export type MessageChatbotUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageChatbot
     */
    select?: Prisma.MessageChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MessageChatbot
     */
    omit?: Prisma.MessageChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MessageChatbotInclude<ExtArgs> | null;
    /**
     * The data needed to update a MessageChatbot.
     */
    data: Prisma.XOR<Prisma.MessageChatbotUpdateInput, Prisma.MessageChatbotUncheckedUpdateInput>;
    /**
     * Choose, which MessageChatbot to update.
     */
    where: Prisma.MessageChatbotWhereUniqueInput;
};
/**
 * MessageChatbot updateMany
 */
export type MessageChatbotUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update MessageChatbots.
     */
    data: Prisma.XOR<Prisma.MessageChatbotUpdateManyMutationInput, Prisma.MessageChatbotUncheckedUpdateManyInput>;
    /**
     * Filter which MessageChatbots to update
     */
    where?: Prisma.MessageChatbotWhereInput;
    /**
     * Limit how many MessageChatbots to update.
     */
    limit?: number;
};
/**
 * MessageChatbot updateManyAndReturn
 */
export type MessageChatbotUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageChatbot
     */
    select?: Prisma.MessageChatbotSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MessageChatbot
     */
    omit?: Prisma.MessageChatbotOmit<ExtArgs> | null;
    /**
     * The data used to update MessageChatbots.
     */
    data: Prisma.XOR<Prisma.MessageChatbotUpdateManyMutationInput, Prisma.MessageChatbotUncheckedUpdateManyInput>;
    /**
     * Filter which MessageChatbots to update
     */
    where?: Prisma.MessageChatbotWhereInput;
    /**
     * Limit how many MessageChatbots to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MessageChatbotIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * MessageChatbot upsert
 */
export type MessageChatbotUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageChatbot
     */
    select?: Prisma.MessageChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MessageChatbot
     */
    omit?: Prisma.MessageChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MessageChatbotInclude<ExtArgs> | null;
    /**
     * The filter to search for the MessageChatbot to update in case it exists.
     */
    where: Prisma.MessageChatbotWhereUniqueInput;
    /**
     * In case the MessageChatbot found by the `where` argument doesn't exist, create a new MessageChatbot with this data.
     */
    create: Prisma.XOR<Prisma.MessageChatbotCreateInput, Prisma.MessageChatbotUncheckedCreateInput>;
    /**
     * In case the MessageChatbot was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MessageChatbotUpdateInput, Prisma.MessageChatbotUncheckedUpdateInput>;
};
/**
 * MessageChatbot delete
 */
export type MessageChatbotDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageChatbot
     */
    select?: Prisma.MessageChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MessageChatbot
     */
    omit?: Prisma.MessageChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MessageChatbotInclude<ExtArgs> | null;
    /**
     * Filter which MessageChatbot to delete.
     */
    where: Prisma.MessageChatbotWhereUniqueInput;
};
/**
 * MessageChatbot deleteMany
 */
export type MessageChatbotDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MessageChatbots to delete
     */
    where?: Prisma.MessageChatbotWhereInput;
    /**
     * Limit how many MessageChatbots to delete.
     */
    limit?: number;
};
/**
 * MessageChatbot without action
 */
export type MessageChatbotDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageChatbot
     */
    select?: Prisma.MessageChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MessageChatbot
     */
    omit?: Prisma.MessageChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MessageChatbotInclude<ExtArgs> | null;
};
//# sourceMappingURL=MessageChatbot.d.ts.map