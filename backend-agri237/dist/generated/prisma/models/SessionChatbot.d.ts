import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model SessionChatbot
 *
 */
export type SessionChatbotModel = runtime.Types.Result.DefaultSelection<Prisma.$SessionChatbotPayload>;
export type AggregateSessionChatbot = {
    _count: SessionChatbotCountAggregateOutputType | null;
    _min: SessionChatbotMinAggregateOutputType | null;
    _max: SessionChatbotMaxAggregateOutputType | null;
};
export type SessionChatbotMinAggregateOutputType = {
    id: string | null;
    titre: string | null;
    createdAt: Date | null;
    utilisateurId: string | null;
};
export type SessionChatbotMaxAggregateOutputType = {
    id: string | null;
    titre: string | null;
    createdAt: Date | null;
    utilisateurId: string | null;
};
export type SessionChatbotCountAggregateOutputType = {
    id: number;
    titre: number;
    createdAt: number;
    utilisateurId: number;
    _all: number;
};
export type SessionChatbotMinAggregateInputType = {
    id?: true;
    titre?: true;
    createdAt?: true;
    utilisateurId?: true;
};
export type SessionChatbotMaxAggregateInputType = {
    id?: true;
    titre?: true;
    createdAt?: true;
    utilisateurId?: true;
};
export type SessionChatbotCountAggregateInputType = {
    id?: true;
    titre?: true;
    createdAt?: true;
    utilisateurId?: true;
    _all?: true;
};
export type SessionChatbotAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which SessionChatbot to aggregate.
     */
    where?: Prisma.SessionChatbotWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SessionChatbots to fetch.
     */
    orderBy?: Prisma.SessionChatbotOrderByWithRelationInput | Prisma.SessionChatbotOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.SessionChatbotWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SessionChatbots from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SessionChatbots.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned SessionChatbots
    **/
    _count?: true | SessionChatbotCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: SessionChatbotMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: SessionChatbotMaxAggregateInputType;
};
export type GetSessionChatbotAggregateType<T extends SessionChatbotAggregateArgs> = {
    [P in keyof T & keyof AggregateSessionChatbot]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSessionChatbot[P]> : Prisma.GetScalarType<T[P], AggregateSessionChatbot[P]>;
};
export type SessionChatbotGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionChatbotWhereInput;
    orderBy?: Prisma.SessionChatbotOrderByWithAggregationInput | Prisma.SessionChatbotOrderByWithAggregationInput[];
    by: Prisma.SessionChatbotScalarFieldEnum[] | Prisma.SessionChatbotScalarFieldEnum;
    having?: Prisma.SessionChatbotScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SessionChatbotCountAggregateInputType | true;
    _min?: SessionChatbotMinAggregateInputType;
    _max?: SessionChatbotMaxAggregateInputType;
};
export type SessionChatbotGroupByOutputType = {
    id: string;
    titre: string | null;
    createdAt: Date;
    utilisateurId: string;
    _count: SessionChatbotCountAggregateOutputType | null;
    _min: SessionChatbotMinAggregateOutputType | null;
    _max: SessionChatbotMaxAggregateOutputType | null;
};
export type GetSessionChatbotGroupByPayload<T extends SessionChatbotGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SessionChatbotGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SessionChatbotGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SessionChatbotGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SessionChatbotGroupByOutputType[P]>;
}>>;
export type SessionChatbotWhereInput = {
    AND?: Prisma.SessionChatbotWhereInput | Prisma.SessionChatbotWhereInput[];
    OR?: Prisma.SessionChatbotWhereInput[];
    NOT?: Prisma.SessionChatbotWhereInput | Prisma.SessionChatbotWhereInput[];
    id?: Prisma.StringFilter<"SessionChatbot"> | string;
    titre?: Prisma.StringNullableFilter<"SessionChatbot"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"SessionChatbot"> | Date | string;
    utilisateurId?: Prisma.StringFilter<"SessionChatbot"> | string;
    utilisateur?: Prisma.XOR<Prisma.UtilisateurScalarRelationFilter, Prisma.UtilisateurWhereInput>;
    messages?: Prisma.MessageChatbotListRelationFilter;
};
export type SessionChatbotOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    titre?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    utilisateurId?: Prisma.SortOrder;
    utilisateur?: Prisma.UtilisateurOrderByWithRelationInput;
    messages?: Prisma.MessageChatbotOrderByRelationAggregateInput;
};
export type SessionChatbotWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.SessionChatbotWhereInput | Prisma.SessionChatbotWhereInput[];
    OR?: Prisma.SessionChatbotWhereInput[];
    NOT?: Prisma.SessionChatbotWhereInput | Prisma.SessionChatbotWhereInput[];
    titre?: Prisma.StringNullableFilter<"SessionChatbot"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"SessionChatbot"> | Date | string;
    utilisateurId?: Prisma.StringFilter<"SessionChatbot"> | string;
    utilisateur?: Prisma.XOR<Prisma.UtilisateurScalarRelationFilter, Prisma.UtilisateurWhereInput>;
    messages?: Prisma.MessageChatbotListRelationFilter;
}, "id">;
export type SessionChatbotOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    titre?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    utilisateurId?: Prisma.SortOrder;
    _count?: Prisma.SessionChatbotCountOrderByAggregateInput;
    _max?: Prisma.SessionChatbotMaxOrderByAggregateInput;
    _min?: Prisma.SessionChatbotMinOrderByAggregateInput;
};
export type SessionChatbotScalarWhereWithAggregatesInput = {
    AND?: Prisma.SessionChatbotScalarWhereWithAggregatesInput | Prisma.SessionChatbotScalarWhereWithAggregatesInput[];
    OR?: Prisma.SessionChatbotScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SessionChatbotScalarWhereWithAggregatesInput | Prisma.SessionChatbotScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"SessionChatbot"> | string;
    titre?: Prisma.StringNullableWithAggregatesFilter<"SessionChatbot"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"SessionChatbot"> | Date | string;
    utilisateurId?: Prisma.StringWithAggregatesFilter<"SessionChatbot"> | string;
};
export type SessionChatbotCreateInput = {
    id?: string;
    titre?: string | null;
    createdAt?: Date | string;
    utilisateur: Prisma.UtilisateurCreateNestedOneWithoutSessionsBotInput;
    messages?: Prisma.MessageChatbotCreateNestedManyWithoutSessionInput;
};
export type SessionChatbotUncheckedCreateInput = {
    id?: string;
    titre?: string | null;
    createdAt?: Date | string;
    utilisateurId: string;
    messages?: Prisma.MessageChatbotUncheckedCreateNestedManyWithoutSessionInput;
};
export type SessionChatbotUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    titre?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    utilisateur?: Prisma.UtilisateurUpdateOneRequiredWithoutSessionsBotNestedInput;
    messages?: Prisma.MessageChatbotUpdateManyWithoutSessionNestedInput;
};
export type SessionChatbotUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    titre?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    utilisateurId?: Prisma.StringFieldUpdateOperationsInput | string;
    messages?: Prisma.MessageChatbotUncheckedUpdateManyWithoutSessionNestedInput;
};
export type SessionChatbotCreateManyInput = {
    id?: string;
    titre?: string | null;
    createdAt?: Date | string;
    utilisateurId: string;
};
export type SessionChatbotUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    titre?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SessionChatbotUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    titre?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    utilisateurId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SessionChatbotListRelationFilter = {
    every?: Prisma.SessionChatbotWhereInput;
    some?: Prisma.SessionChatbotWhereInput;
    none?: Prisma.SessionChatbotWhereInput;
};
export type SessionChatbotOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SessionChatbotCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    titre?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    utilisateurId?: Prisma.SortOrder;
};
export type SessionChatbotMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    titre?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    utilisateurId?: Prisma.SortOrder;
};
export type SessionChatbotMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    titre?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    utilisateurId?: Prisma.SortOrder;
};
export type SessionChatbotScalarRelationFilter = {
    is?: Prisma.SessionChatbotWhereInput;
    isNot?: Prisma.SessionChatbotWhereInput;
};
export type SessionChatbotCreateNestedManyWithoutUtilisateurInput = {
    create?: Prisma.XOR<Prisma.SessionChatbotCreateWithoutUtilisateurInput, Prisma.SessionChatbotUncheckedCreateWithoutUtilisateurInput> | Prisma.SessionChatbotCreateWithoutUtilisateurInput[] | Prisma.SessionChatbotUncheckedCreateWithoutUtilisateurInput[];
    connectOrCreate?: Prisma.SessionChatbotCreateOrConnectWithoutUtilisateurInput | Prisma.SessionChatbotCreateOrConnectWithoutUtilisateurInput[];
    createMany?: Prisma.SessionChatbotCreateManyUtilisateurInputEnvelope;
    connect?: Prisma.SessionChatbotWhereUniqueInput | Prisma.SessionChatbotWhereUniqueInput[];
};
export type SessionChatbotUncheckedCreateNestedManyWithoutUtilisateurInput = {
    create?: Prisma.XOR<Prisma.SessionChatbotCreateWithoutUtilisateurInput, Prisma.SessionChatbotUncheckedCreateWithoutUtilisateurInput> | Prisma.SessionChatbotCreateWithoutUtilisateurInput[] | Prisma.SessionChatbotUncheckedCreateWithoutUtilisateurInput[];
    connectOrCreate?: Prisma.SessionChatbotCreateOrConnectWithoutUtilisateurInput | Prisma.SessionChatbotCreateOrConnectWithoutUtilisateurInput[];
    createMany?: Prisma.SessionChatbotCreateManyUtilisateurInputEnvelope;
    connect?: Prisma.SessionChatbotWhereUniqueInput | Prisma.SessionChatbotWhereUniqueInput[];
};
export type SessionChatbotUpdateManyWithoutUtilisateurNestedInput = {
    create?: Prisma.XOR<Prisma.SessionChatbotCreateWithoutUtilisateurInput, Prisma.SessionChatbotUncheckedCreateWithoutUtilisateurInput> | Prisma.SessionChatbotCreateWithoutUtilisateurInput[] | Prisma.SessionChatbotUncheckedCreateWithoutUtilisateurInput[];
    connectOrCreate?: Prisma.SessionChatbotCreateOrConnectWithoutUtilisateurInput | Prisma.SessionChatbotCreateOrConnectWithoutUtilisateurInput[];
    upsert?: Prisma.SessionChatbotUpsertWithWhereUniqueWithoutUtilisateurInput | Prisma.SessionChatbotUpsertWithWhereUniqueWithoutUtilisateurInput[];
    createMany?: Prisma.SessionChatbotCreateManyUtilisateurInputEnvelope;
    set?: Prisma.SessionChatbotWhereUniqueInput | Prisma.SessionChatbotWhereUniqueInput[];
    disconnect?: Prisma.SessionChatbotWhereUniqueInput | Prisma.SessionChatbotWhereUniqueInput[];
    delete?: Prisma.SessionChatbotWhereUniqueInput | Prisma.SessionChatbotWhereUniqueInput[];
    connect?: Prisma.SessionChatbotWhereUniqueInput | Prisma.SessionChatbotWhereUniqueInput[];
    update?: Prisma.SessionChatbotUpdateWithWhereUniqueWithoutUtilisateurInput | Prisma.SessionChatbotUpdateWithWhereUniqueWithoutUtilisateurInput[];
    updateMany?: Prisma.SessionChatbotUpdateManyWithWhereWithoutUtilisateurInput | Prisma.SessionChatbotUpdateManyWithWhereWithoutUtilisateurInput[];
    deleteMany?: Prisma.SessionChatbotScalarWhereInput | Prisma.SessionChatbotScalarWhereInput[];
};
export type SessionChatbotUncheckedUpdateManyWithoutUtilisateurNestedInput = {
    create?: Prisma.XOR<Prisma.SessionChatbotCreateWithoutUtilisateurInput, Prisma.SessionChatbotUncheckedCreateWithoutUtilisateurInput> | Prisma.SessionChatbotCreateWithoutUtilisateurInput[] | Prisma.SessionChatbotUncheckedCreateWithoutUtilisateurInput[];
    connectOrCreate?: Prisma.SessionChatbotCreateOrConnectWithoutUtilisateurInput | Prisma.SessionChatbotCreateOrConnectWithoutUtilisateurInput[];
    upsert?: Prisma.SessionChatbotUpsertWithWhereUniqueWithoutUtilisateurInput | Prisma.SessionChatbotUpsertWithWhereUniqueWithoutUtilisateurInput[];
    createMany?: Prisma.SessionChatbotCreateManyUtilisateurInputEnvelope;
    set?: Prisma.SessionChatbotWhereUniqueInput | Prisma.SessionChatbotWhereUniqueInput[];
    disconnect?: Prisma.SessionChatbotWhereUniqueInput | Prisma.SessionChatbotWhereUniqueInput[];
    delete?: Prisma.SessionChatbotWhereUniqueInput | Prisma.SessionChatbotWhereUniqueInput[];
    connect?: Prisma.SessionChatbotWhereUniqueInput | Prisma.SessionChatbotWhereUniqueInput[];
    update?: Prisma.SessionChatbotUpdateWithWhereUniqueWithoutUtilisateurInput | Prisma.SessionChatbotUpdateWithWhereUniqueWithoutUtilisateurInput[];
    updateMany?: Prisma.SessionChatbotUpdateManyWithWhereWithoutUtilisateurInput | Prisma.SessionChatbotUpdateManyWithWhereWithoutUtilisateurInput[];
    deleteMany?: Prisma.SessionChatbotScalarWhereInput | Prisma.SessionChatbotScalarWhereInput[];
};
export type SessionChatbotCreateNestedOneWithoutMessagesInput = {
    create?: Prisma.XOR<Prisma.SessionChatbotCreateWithoutMessagesInput, Prisma.SessionChatbotUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.SessionChatbotCreateOrConnectWithoutMessagesInput;
    connect?: Prisma.SessionChatbotWhereUniqueInput;
};
export type SessionChatbotUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: Prisma.XOR<Prisma.SessionChatbotCreateWithoutMessagesInput, Prisma.SessionChatbotUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.SessionChatbotCreateOrConnectWithoutMessagesInput;
    upsert?: Prisma.SessionChatbotUpsertWithoutMessagesInput;
    connect?: Prisma.SessionChatbotWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SessionChatbotUpdateToOneWithWhereWithoutMessagesInput, Prisma.SessionChatbotUpdateWithoutMessagesInput>, Prisma.SessionChatbotUncheckedUpdateWithoutMessagesInput>;
};
export type SessionChatbotCreateWithoutUtilisateurInput = {
    id?: string;
    titre?: string | null;
    createdAt?: Date | string;
    messages?: Prisma.MessageChatbotCreateNestedManyWithoutSessionInput;
};
export type SessionChatbotUncheckedCreateWithoutUtilisateurInput = {
    id?: string;
    titre?: string | null;
    createdAt?: Date | string;
    messages?: Prisma.MessageChatbotUncheckedCreateNestedManyWithoutSessionInput;
};
export type SessionChatbotCreateOrConnectWithoutUtilisateurInput = {
    where: Prisma.SessionChatbotWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionChatbotCreateWithoutUtilisateurInput, Prisma.SessionChatbotUncheckedCreateWithoutUtilisateurInput>;
};
export type SessionChatbotCreateManyUtilisateurInputEnvelope = {
    data: Prisma.SessionChatbotCreateManyUtilisateurInput | Prisma.SessionChatbotCreateManyUtilisateurInput[];
    skipDuplicates?: boolean;
};
export type SessionChatbotUpsertWithWhereUniqueWithoutUtilisateurInput = {
    where: Prisma.SessionChatbotWhereUniqueInput;
    update: Prisma.XOR<Prisma.SessionChatbotUpdateWithoutUtilisateurInput, Prisma.SessionChatbotUncheckedUpdateWithoutUtilisateurInput>;
    create: Prisma.XOR<Prisma.SessionChatbotCreateWithoutUtilisateurInput, Prisma.SessionChatbotUncheckedCreateWithoutUtilisateurInput>;
};
export type SessionChatbotUpdateWithWhereUniqueWithoutUtilisateurInput = {
    where: Prisma.SessionChatbotWhereUniqueInput;
    data: Prisma.XOR<Prisma.SessionChatbotUpdateWithoutUtilisateurInput, Prisma.SessionChatbotUncheckedUpdateWithoutUtilisateurInput>;
};
export type SessionChatbotUpdateManyWithWhereWithoutUtilisateurInput = {
    where: Prisma.SessionChatbotScalarWhereInput;
    data: Prisma.XOR<Prisma.SessionChatbotUpdateManyMutationInput, Prisma.SessionChatbotUncheckedUpdateManyWithoutUtilisateurInput>;
};
export type SessionChatbotScalarWhereInput = {
    AND?: Prisma.SessionChatbotScalarWhereInput | Prisma.SessionChatbotScalarWhereInput[];
    OR?: Prisma.SessionChatbotScalarWhereInput[];
    NOT?: Prisma.SessionChatbotScalarWhereInput | Prisma.SessionChatbotScalarWhereInput[];
    id?: Prisma.StringFilter<"SessionChatbot"> | string;
    titre?: Prisma.StringNullableFilter<"SessionChatbot"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"SessionChatbot"> | Date | string;
    utilisateurId?: Prisma.StringFilter<"SessionChatbot"> | string;
};
export type SessionChatbotCreateWithoutMessagesInput = {
    id?: string;
    titre?: string | null;
    createdAt?: Date | string;
    utilisateur: Prisma.UtilisateurCreateNestedOneWithoutSessionsBotInput;
};
export type SessionChatbotUncheckedCreateWithoutMessagesInput = {
    id?: string;
    titre?: string | null;
    createdAt?: Date | string;
    utilisateurId: string;
};
export type SessionChatbotCreateOrConnectWithoutMessagesInput = {
    where: Prisma.SessionChatbotWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionChatbotCreateWithoutMessagesInput, Prisma.SessionChatbotUncheckedCreateWithoutMessagesInput>;
};
export type SessionChatbotUpsertWithoutMessagesInput = {
    update: Prisma.XOR<Prisma.SessionChatbotUpdateWithoutMessagesInput, Prisma.SessionChatbotUncheckedUpdateWithoutMessagesInput>;
    create: Prisma.XOR<Prisma.SessionChatbotCreateWithoutMessagesInput, Prisma.SessionChatbotUncheckedCreateWithoutMessagesInput>;
    where?: Prisma.SessionChatbotWhereInput;
};
export type SessionChatbotUpdateToOneWithWhereWithoutMessagesInput = {
    where?: Prisma.SessionChatbotWhereInput;
    data: Prisma.XOR<Prisma.SessionChatbotUpdateWithoutMessagesInput, Prisma.SessionChatbotUncheckedUpdateWithoutMessagesInput>;
};
export type SessionChatbotUpdateWithoutMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    titre?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    utilisateur?: Prisma.UtilisateurUpdateOneRequiredWithoutSessionsBotNestedInput;
};
export type SessionChatbotUncheckedUpdateWithoutMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    titre?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    utilisateurId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SessionChatbotCreateManyUtilisateurInput = {
    id?: string;
    titre?: string | null;
    createdAt?: Date | string;
};
export type SessionChatbotUpdateWithoutUtilisateurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    titre?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    messages?: Prisma.MessageChatbotUpdateManyWithoutSessionNestedInput;
};
export type SessionChatbotUncheckedUpdateWithoutUtilisateurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    titre?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    messages?: Prisma.MessageChatbotUncheckedUpdateManyWithoutSessionNestedInput;
};
export type SessionChatbotUncheckedUpdateManyWithoutUtilisateurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    titre?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type SessionChatbotCountOutputType
 */
export type SessionChatbotCountOutputType = {
    messages: number;
};
export type SessionChatbotCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    messages?: boolean | SessionChatbotCountOutputTypeCountMessagesArgs;
};
/**
 * SessionChatbotCountOutputType without action
 */
export type SessionChatbotCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionChatbotCountOutputType
     */
    select?: Prisma.SessionChatbotCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * SessionChatbotCountOutputType without action
 */
export type SessionChatbotCountOutputTypeCountMessagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MessageChatbotWhereInput;
};
export type SessionChatbotSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    titre?: boolean;
    createdAt?: boolean;
    utilisateurId?: boolean;
    utilisateur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    messages?: boolean | Prisma.SessionChatbot$messagesArgs<ExtArgs>;
    _count?: boolean | Prisma.SessionChatbotCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["sessionChatbot"]>;
export type SessionChatbotSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    titre?: boolean;
    createdAt?: boolean;
    utilisateurId?: boolean;
    utilisateur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["sessionChatbot"]>;
export type SessionChatbotSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    titre?: boolean;
    createdAt?: boolean;
    utilisateurId?: boolean;
    utilisateur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["sessionChatbot"]>;
export type SessionChatbotSelectScalar = {
    id?: boolean;
    titre?: boolean;
    createdAt?: boolean;
    utilisateurId?: boolean;
};
export type SessionChatbotOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "titre" | "createdAt" | "utilisateurId", ExtArgs["result"]["sessionChatbot"]>;
export type SessionChatbotInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    utilisateur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    messages?: boolean | Prisma.SessionChatbot$messagesArgs<ExtArgs>;
    _count?: boolean | Prisma.SessionChatbotCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SessionChatbotIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    utilisateur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
};
export type SessionChatbotIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    utilisateur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
};
export type $SessionChatbotPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SessionChatbot";
    objects: {
        utilisateur: Prisma.$UtilisateurPayload<ExtArgs>;
        messages: Prisma.$MessageChatbotPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        titre: string | null;
        createdAt: Date;
        utilisateurId: string;
    }, ExtArgs["result"]["sessionChatbot"]>;
    composites: {};
};
export type SessionChatbotGetPayload<S extends boolean | null | undefined | SessionChatbotDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SessionChatbotPayload, S>;
export type SessionChatbotCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SessionChatbotFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SessionChatbotCountAggregateInputType | true;
};
export interface SessionChatbotDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SessionChatbot'];
        meta: {
            name: 'SessionChatbot';
        };
    };
    /**
     * Find zero or one SessionChatbot that matches the filter.
     * @param {SessionChatbotFindUniqueArgs} args - Arguments to find a SessionChatbot
     * @example
     * // Get one SessionChatbot
     * const sessionChatbot = await prisma.sessionChatbot.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SessionChatbotFindUniqueArgs>(args: Prisma.SelectSubset<T, SessionChatbotFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SessionChatbotClient<runtime.Types.Result.GetResult<Prisma.$SessionChatbotPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one SessionChatbot that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SessionChatbotFindUniqueOrThrowArgs} args - Arguments to find a SessionChatbot
     * @example
     * // Get one SessionChatbot
     * const sessionChatbot = await prisma.sessionChatbot.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SessionChatbotFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SessionChatbotFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SessionChatbotClient<runtime.Types.Result.GetResult<Prisma.$SessionChatbotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first SessionChatbot that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionChatbotFindFirstArgs} args - Arguments to find a SessionChatbot
     * @example
     * // Get one SessionChatbot
     * const sessionChatbot = await prisma.sessionChatbot.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SessionChatbotFindFirstArgs>(args?: Prisma.SelectSubset<T, SessionChatbotFindFirstArgs<ExtArgs>>): Prisma.Prisma__SessionChatbotClient<runtime.Types.Result.GetResult<Prisma.$SessionChatbotPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first SessionChatbot that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionChatbotFindFirstOrThrowArgs} args - Arguments to find a SessionChatbot
     * @example
     * // Get one SessionChatbot
     * const sessionChatbot = await prisma.sessionChatbot.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SessionChatbotFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SessionChatbotFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SessionChatbotClient<runtime.Types.Result.GetResult<Prisma.$SessionChatbotPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more SessionChatbots that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionChatbotFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SessionChatbots
     * const sessionChatbots = await prisma.sessionChatbot.findMany()
     *
     * // Get first 10 SessionChatbots
     * const sessionChatbots = await prisma.sessionChatbot.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const sessionChatbotWithIdOnly = await prisma.sessionChatbot.findMany({ select: { id: true } })
     *
     */
    findMany<T extends SessionChatbotFindManyArgs>(args?: Prisma.SelectSubset<T, SessionChatbotFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionChatbotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a SessionChatbot.
     * @param {SessionChatbotCreateArgs} args - Arguments to create a SessionChatbot.
     * @example
     * // Create one SessionChatbot
     * const SessionChatbot = await prisma.sessionChatbot.create({
     *   data: {
     *     // ... data to create a SessionChatbot
     *   }
     * })
     *
     */
    create<T extends SessionChatbotCreateArgs>(args: Prisma.SelectSubset<T, SessionChatbotCreateArgs<ExtArgs>>): Prisma.Prisma__SessionChatbotClient<runtime.Types.Result.GetResult<Prisma.$SessionChatbotPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many SessionChatbots.
     * @param {SessionChatbotCreateManyArgs} args - Arguments to create many SessionChatbots.
     * @example
     * // Create many SessionChatbots
     * const sessionChatbot = await prisma.sessionChatbot.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends SessionChatbotCreateManyArgs>(args?: Prisma.SelectSubset<T, SessionChatbotCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many SessionChatbots and returns the data saved in the database.
     * @param {SessionChatbotCreateManyAndReturnArgs} args - Arguments to create many SessionChatbots.
     * @example
     * // Create many SessionChatbots
     * const sessionChatbot = await prisma.sessionChatbot.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many SessionChatbots and only return the `id`
     * const sessionChatbotWithIdOnly = await prisma.sessionChatbot.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends SessionChatbotCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SessionChatbotCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionChatbotPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a SessionChatbot.
     * @param {SessionChatbotDeleteArgs} args - Arguments to delete one SessionChatbot.
     * @example
     * // Delete one SessionChatbot
     * const SessionChatbot = await prisma.sessionChatbot.delete({
     *   where: {
     *     // ... filter to delete one SessionChatbot
     *   }
     * })
     *
     */
    delete<T extends SessionChatbotDeleteArgs>(args: Prisma.SelectSubset<T, SessionChatbotDeleteArgs<ExtArgs>>): Prisma.Prisma__SessionChatbotClient<runtime.Types.Result.GetResult<Prisma.$SessionChatbotPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one SessionChatbot.
     * @param {SessionChatbotUpdateArgs} args - Arguments to update one SessionChatbot.
     * @example
     * // Update one SessionChatbot
     * const sessionChatbot = await prisma.sessionChatbot.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends SessionChatbotUpdateArgs>(args: Prisma.SelectSubset<T, SessionChatbotUpdateArgs<ExtArgs>>): Prisma.Prisma__SessionChatbotClient<runtime.Types.Result.GetResult<Prisma.$SessionChatbotPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more SessionChatbots.
     * @param {SessionChatbotDeleteManyArgs} args - Arguments to filter SessionChatbots to delete.
     * @example
     * // Delete a few SessionChatbots
     * const { count } = await prisma.sessionChatbot.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends SessionChatbotDeleteManyArgs>(args?: Prisma.SelectSubset<T, SessionChatbotDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more SessionChatbots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionChatbotUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SessionChatbots
     * const sessionChatbot = await prisma.sessionChatbot.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends SessionChatbotUpdateManyArgs>(args: Prisma.SelectSubset<T, SessionChatbotUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more SessionChatbots and returns the data updated in the database.
     * @param {SessionChatbotUpdateManyAndReturnArgs} args - Arguments to update many SessionChatbots.
     * @example
     * // Update many SessionChatbots
     * const sessionChatbot = await prisma.sessionChatbot.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more SessionChatbots and only return the `id`
     * const sessionChatbotWithIdOnly = await prisma.sessionChatbot.updateManyAndReturn({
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
    updateManyAndReturn<T extends SessionChatbotUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SessionChatbotUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionChatbotPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one SessionChatbot.
     * @param {SessionChatbotUpsertArgs} args - Arguments to update or create a SessionChatbot.
     * @example
     * // Update or create a SessionChatbot
     * const sessionChatbot = await prisma.sessionChatbot.upsert({
     *   create: {
     *     // ... data to create a SessionChatbot
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SessionChatbot we want to update
     *   }
     * })
     */
    upsert<T extends SessionChatbotUpsertArgs>(args: Prisma.SelectSubset<T, SessionChatbotUpsertArgs<ExtArgs>>): Prisma.Prisma__SessionChatbotClient<runtime.Types.Result.GetResult<Prisma.$SessionChatbotPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of SessionChatbots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionChatbotCountArgs} args - Arguments to filter SessionChatbots to count.
     * @example
     * // Count the number of SessionChatbots
     * const count = await prisma.sessionChatbot.count({
     *   where: {
     *     // ... the filter for the SessionChatbots we want to count
     *   }
     * })
    **/
    count<T extends SessionChatbotCountArgs>(args?: Prisma.Subset<T, SessionChatbotCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SessionChatbotCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a SessionChatbot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionChatbotAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SessionChatbotAggregateArgs>(args: Prisma.Subset<T, SessionChatbotAggregateArgs>): Prisma.PrismaPromise<GetSessionChatbotAggregateType<T>>;
    /**
     * Group by SessionChatbot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionChatbotGroupByArgs} args - Group by arguments.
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
    groupBy<T extends SessionChatbotGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SessionChatbotGroupByArgs['orderBy'];
    } : {
        orderBy?: SessionChatbotGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SessionChatbotGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionChatbotGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the SessionChatbot model
     */
    readonly fields: SessionChatbotFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for SessionChatbot.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__SessionChatbotClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    utilisateur<T extends Prisma.UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UtilisateurDefaultArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    messages<T extends Prisma.SessionChatbot$messagesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SessionChatbot$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MessageChatbotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the SessionChatbot model
 */
export interface SessionChatbotFieldRefs {
    readonly id: Prisma.FieldRef<"SessionChatbot", 'String'>;
    readonly titre: Prisma.FieldRef<"SessionChatbot", 'String'>;
    readonly createdAt: Prisma.FieldRef<"SessionChatbot", 'DateTime'>;
    readonly utilisateurId: Prisma.FieldRef<"SessionChatbot", 'String'>;
}
/**
 * SessionChatbot findUnique
 */
export type SessionChatbotFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionChatbot
     */
    select?: Prisma.SessionChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SessionChatbot
     */
    omit?: Prisma.SessionChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SessionChatbotInclude<ExtArgs> | null;
    /**
     * Filter, which SessionChatbot to fetch.
     */
    where: Prisma.SessionChatbotWhereUniqueInput;
};
/**
 * SessionChatbot findUniqueOrThrow
 */
export type SessionChatbotFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionChatbot
     */
    select?: Prisma.SessionChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SessionChatbot
     */
    omit?: Prisma.SessionChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SessionChatbotInclude<ExtArgs> | null;
    /**
     * Filter, which SessionChatbot to fetch.
     */
    where: Prisma.SessionChatbotWhereUniqueInput;
};
/**
 * SessionChatbot findFirst
 */
export type SessionChatbotFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionChatbot
     */
    select?: Prisma.SessionChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SessionChatbot
     */
    omit?: Prisma.SessionChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SessionChatbotInclude<ExtArgs> | null;
    /**
     * Filter, which SessionChatbot to fetch.
     */
    where?: Prisma.SessionChatbotWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SessionChatbots to fetch.
     */
    orderBy?: Prisma.SessionChatbotOrderByWithRelationInput | Prisma.SessionChatbotOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for SessionChatbots.
     */
    cursor?: Prisma.SessionChatbotWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SessionChatbots from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SessionChatbots.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SessionChatbots.
     */
    distinct?: Prisma.SessionChatbotScalarFieldEnum | Prisma.SessionChatbotScalarFieldEnum[];
};
/**
 * SessionChatbot findFirstOrThrow
 */
export type SessionChatbotFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionChatbot
     */
    select?: Prisma.SessionChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SessionChatbot
     */
    omit?: Prisma.SessionChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SessionChatbotInclude<ExtArgs> | null;
    /**
     * Filter, which SessionChatbot to fetch.
     */
    where?: Prisma.SessionChatbotWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SessionChatbots to fetch.
     */
    orderBy?: Prisma.SessionChatbotOrderByWithRelationInput | Prisma.SessionChatbotOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for SessionChatbots.
     */
    cursor?: Prisma.SessionChatbotWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SessionChatbots from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SessionChatbots.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SessionChatbots.
     */
    distinct?: Prisma.SessionChatbotScalarFieldEnum | Prisma.SessionChatbotScalarFieldEnum[];
};
/**
 * SessionChatbot findMany
 */
export type SessionChatbotFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionChatbot
     */
    select?: Prisma.SessionChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SessionChatbot
     */
    omit?: Prisma.SessionChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SessionChatbotInclude<ExtArgs> | null;
    /**
     * Filter, which SessionChatbots to fetch.
     */
    where?: Prisma.SessionChatbotWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SessionChatbots to fetch.
     */
    orderBy?: Prisma.SessionChatbotOrderByWithRelationInput | Prisma.SessionChatbotOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing SessionChatbots.
     */
    cursor?: Prisma.SessionChatbotWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SessionChatbots from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SessionChatbots.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SessionChatbots.
     */
    distinct?: Prisma.SessionChatbotScalarFieldEnum | Prisma.SessionChatbotScalarFieldEnum[];
};
/**
 * SessionChatbot create
 */
export type SessionChatbotCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionChatbot
     */
    select?: Prisma.SessionChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SessionChatbot
     */
    omit?: Prisma.SessionChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SessionChatbotInclude<ExtArgs> | null;
    /**
     * The data needed to create a SessionChatbot.
     */
    data: Prisma.XOR<Prisma.SessionChatbotCreateInput, Prisma.SessionChatbotUncheckedCreateInput>;
};
/**
 * SessionChatbot createMany
 */
export type SessionChatbotCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many SessionChatbots.
     */
    data: Prisma.SessionChatbotCreateManyInput | Prisma.SessionChatbotCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * SessionChatbot createManyAndReturn
 */
export type SessionChatbotCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionChatbot
     */
    select?: Prisma.SessionChatbotSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the SessionChatbot
     */
    omit?: Prisma.SessionChatbotOmit<ExtArgs> | null;
    /**
     * The data used to create many SessionChatbots.
     */
    data: Prisma.SessionChatbotCreateManyInput | Prisma.SessionChatbotCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SessionChatbotIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * SessionChatbot update
 */
export type SessionChatbotUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionChatbot
     */
    select?: Prisma.SessionChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SessionChatbot
     */
    omit?: Prisma.SessionChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SessionChatbotInclude<ExtArgs> | null;
    /**
     * The data needed to update a SessionChatbot.
     */
    data: Prisma.XOR<Prisma.SessionChatbotUpdateInput, Prisma.SessionChatbotUncheckedUpdateInput>;
    /**
     * Choose, which SessionChatbot to update.
     */
    where: Prisma.SessionChatbotWhereUniqueInput;
};
/**
 * SessionChatbot updateMany
 */
export type SessionChatbotUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update SessionChatbots.
     */
    data: Prisma.XOR<Prisma.SessionChatbotUpdateManyMutationInput, Prisma.SessionChatbotUncheckedUpdateManyInput>;
    /**
     * Filter which SessionChatbots to update
     */
    where?: Prisma.SessionChatbotWhereInput;
    /**
     * Limit how many SessionChatbots to update.
     */
    limit?: number;
};
/**
 * SessionChatbot updateManyAndReturn
 */
export type SessionChatbotUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionChatbot
     */
    select?: Prisma.SessionChatbotSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the SessionChatbot
     */
    omit?: Prisma.SessionChatbotOmit<ExtArgs> | null;
    /**
     * The data used to update SessionChatbots.
     */
    data: Prisma.XOR<Prisma.SessionChatbotUpdateManyMutationInput, Prisma.SessionChatbotUncheckedUpdateManyInput>;
    /**
     * Filter which SessionChatbots to update
     */
    where?: Prisma.SessionChatbotWhereInput;
    /**
     * Limit how many SessionChatbots to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SessionChatbotIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * SessionChatbot upsert
 */
export type SessionChatbotUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionChatbot
     */
    select?: Prisma.SessionChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SessionChatbot
     */
    omit?: Prisma.SessionChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SessionChatbotInclude<ExtArgs> | null;
    /**
     * The filter to search for the SessionChatbot to update in case it exists.
     */
    where: Prisma.SessionChatbotWhereUniqueInput;
    /**
     * In case the SessionChatbot found by the `where` argument doesn't exist, create a new SessionChatbot with this data.
     */
    create: Prisma.XOR<Prisma.SessionChatbotCreateInput, Prisma.SessionChatbotUncheckedCreateInput>;
    /**
     * In case the SessionChatbot was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.SessionChatbotUpdateInput, Prisma.SessionChatbotUncheckedUpdateInput>;
};
/**
 * SessionChatbot delete
 */
export type SessionChatbotDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionChatbot
     */
    select?: Prisma.SessionChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SessionChatbot
     */
    omit?: Prisma.SessionChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SessionChatbotInclude<ExtArgs> | null;
    /**
     * Filter which SessionChatbot to delete.
     */
    where: Prisma.SessionChatbotWhereUniqueInput;
};
/**
 * SessionChatbot deleteMany
 */
export type SessionChatbotDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which SessionChatbots to delete
     */
    where?: Prisma.SessionChatbotWhereInput;
    /**
     * Limit how many SessionChatbots to delete.
     */
    limit?: number;
};
/**
 * SessionChatbot.messages
 */
export type SessionChatbot$messagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.MessageChatbotWhereInput;
    orderBy?: Prisma.MessageChatbotOrderByWithRelationInput | Prisma.MessageChatbotOrderByWithRelationInput[];
    cursor?: Prisma.MessageChatbotWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MessageChatbotScalarFieldEnum | Prisma.MessageChatbotScalarFieldEnum[];
};
/**
 * SessionChatbot without action
 */
export type SessionChatbotDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionChatbot
     */
    select?: Prisma.SessionChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SessionChatbot
     */
    omit?: Prisma.SessionChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SessionChatbotInclude<ExtArgs> | null;
};
//# sourceMappingURL=SessionChatbot.d.ts.map