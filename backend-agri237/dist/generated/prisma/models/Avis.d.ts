import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model Avis
 *
 */
export type AvisModel = runtime.Types.Result.DefaultSelection<Prisma.$AvisPayload>;
export type AggregateAvis = {
    _count: AvisCountAggregateOutputType | null;
    _avg: AvisAvgAggregateOutputType | null;
    _sum: AvisSumAggregateOutputType | null;
    _min: AvisMinAggregateOutputType | null;
    _max: AvisMaxAggregateOutputType | null;
};
export type AvisAvgAggregateOutputType = {
    note: number | null;
};
export type AvisSumAggregateOutputType = {
    note: number | null;
};
export type AvisMinAggregateOutputType = {
    id: string | null;
    note: number | null;
    commentaire: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    auteurId: string | null;
    agriculteurId: string | null;
};
export type AvisMaxAggregateOutputType = {
    id: string | null;
    note: number | null;
    commentaire: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    auteurId: string | null;
    agriculteurId: string | null;
};
export type AvisCountAggregateOutputType = {
    id: number;
    note: number;
    commentaire: number;
    createdAt: number;
    updatedAt: number;
    auteurId: number;
    agriculteurId: number;
    _all: number;
};
export type AvisAvgAggregateInputType = {
    note?: true;
};
export type AvisSumAggregateInputType = {
    note?: true;
};
export type AvisMinAggregateInputType = {
    id?: true;
    note?: true;
    commentaire?: true;
    createdAt?: true;
    updatedAt?: true;
    auteurId?: true;
    agriculteurId?: true;
};
export type AvisMaxAggregateInputType = {
    id?: true;
    note?: true;
    commentaire?: true;
    createdAt?: true;
    updatedAt?: true;
    auteurId?: true;
    agriculteurId?: true;
};
export type AvisCountAggregateInputType = {
    id?: true;
    note?: true;
    commentaire?: true;
    createdAt?: true;
    updatedAt?: true;
    auteurId?: true;
    agriculteurId?: true;
    _all?: true;
};
export type AvisAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Avis to aggregate.
     */
    where?: Prisma.AvisWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Avis to fetch.
     */
    orderBy?: Prisma.AvisOrderByWithRelationInput | Prisma.AvisOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.AvisWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Avis from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Avis.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Avis
    **/
    _count?: true | AvisCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: AvisAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: AvisSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: AvisMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: AvisMaxAggregateInputType;
};
export type GetAvisAggregateType<T extends AvisAggregateArgs> = {
    [P in keyof T & keyof AggregateAvis]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAvis[P]> : Prisma.GetScalarType<T[P], AggregateAvis[P]>;
};
export type AvisGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AvisWhereInput;
    orderBy?: Prisma.AvisOrderByWithAggregationInput | Prisma.AvisOrderByWithAggregationInput[];
    by: Prisma.AvisScalarFieldEnum[] | Prisma.AvisScalarFieldEnum;
    having?: Prisma.AvisScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AvisCountAggregateInputType | true;
    _avg?: AvisAvgAggregateInputType;
    _sum?: AvisSumAggregateInputType;
    _min?: AvisMinAggregateInputType;
    _max?: AvisMaxAggregateInputType;
};
export type AvisGroupByOutputType = {
    id: string;
    note: number;
    commentaire: string | null;
    createdAt: Date;
    updatedAt: Date;
    auteurId: string;
    agriculteurId: string;
    _count: AvisCountAggregateOutputType | null;
    _avg: AvisAvgAggregateOutputType | null;
    _sum: AvisSumAggregateOutputType | null;
    _min: AvisMinAggregateOutputType | null;
    _max: AvisMaxAggregateOutputType | null;
};
export type GetAvisGroupByPayload<T extends AvisGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AvisGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AvisGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AvisGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AvisGroupByOutputType[P]>;
}>>;
export type AvisWhereInput = {
    AND?: Prisma.AvisWhereInput | Prisma.AvisWhereInput[];
    OR?: Prisma.AvisWhereInput[];
    NOT?: Prisma.AvisWhereInput | Prisma.AvisWhereInput[];
    id?: Prisma.StringFilter<"Avis"> | string;
    note?: Prisma.IntFilter<"Avis"> | number;
    commentaire?: Prisma.StringNullableFilter<"Avis"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Avis"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Avis"> | Date | string;
    auteurId?: Prisma.StringFilter<"Avis"> | string;
    agriculteurId?: Prisma.StringFilter<"Avis"> | string;
    auteur?: Prisma.XOR<Prisma.UtilisateurScalarRelationFilter, Prisma.UtilisateurWhereInput>;
    agriculteur?: Prisma.XOR<Prisma.UtilisateurScalarRelationFilter, Prisma.UtilisateurWhereInput>;
};
export type AvisOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    commentaire?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    auteurId?: Prisma.SortOrder;
    agriculteurId?: Prisma.SortOrder;
    auteur?: Prisma.UtilisateurOrderByWithRelationInput;
    agriculteur?: Prisma.UtilisateurOrderByWithRelationInput;
};
export type AvisWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    auteurId_agriculteurId?: Prisma.AvisAuteurIdAgriculteurIdCompoundUniqueInput;
    AND?: Prisma.AvisWhereInput | Prisma.AvisWhereInput[];
    OR?: Prisma.AvisWhereInput[];
    NOT?: Prisma.AvisWhereInput | Prisma.AvisWhereInput[];
    note?: Prisma.IntFilter<"Avis"> | number;
    commentaire?: Prisma.StringNullableFilter<"Avis"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Avis"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Avis"> | Date | string;
    auteurId?: Prisma.StringFilter<"Avis"> | string;
    agriculteurId?: Prisma.StringFilter<"Avis"> | string;
    auteur?: Prisma.XOR<Prisma.UtilisateurScalarRelationFilter, Prisma.UtilisateurWhereInput>;
    agriculteur?: Prisma.XOR<Prisma.UtilisateurScalarRelationFilter, Prisma.UtilisateurWhereInput>;
}, "id" | "auteurId_agriculteurId">;
export type AvisOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    commentaire?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    auteurId?: Prisma.SortOrder;
    agriculteurId?: Prisma.SortOrder;
    _count?: Prisma.AvisCountOrderByAggregateInput;
    _avg?: Prisma.AvisAvgOrderByAggregateInput;
    _max?: Prisma.AvisMaxOrderByAggregateInput;
    _min?: Prisma.AvisMinOrderByAggregateInput;
    _sum?: Prisma.AvisSumOrderByAggregateInput;
};
export type AvisScalarWhereWithAggregatesInput = {
    AND?: Prisma.AvisScalarWhereWithAggregatesInput | Prisma.AvisScalarWhereWithAggregatesInput[];
    OR?: Prisma.AvisScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AvisScalarWhereWithAggregatesInput | Prisma.AvisScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Avis"> | string;
    note?: Prisma.IntWithAggregatesFilter<"Avis"> | number;
    commentaire?: Prisma.StringNullableWithAggregatesFilter<"Avis"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Avis"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Avis"> | Date | string;
    auteurId?: Prisma.StringWithAggregatesFilter<"Avis"> | string;
    agriculteurId?: Prisma.StringWithAggregatesFilter<"Avis"> | string;
};
export type AvisCreateInput = {
    id?: string;
    note: number;
    commentaire?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    auteur: Prisma.UtilisateurCreateNestedOneWithoutAvisDonnesInput;
    agriculteur: Prisma.UtilisateurCreateNestedOneWithoutAvisRecusInput;
};
export type AvisUncheckedCreateInput = {
    id?: string;
    note: number;
    commentaire?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    auteurId: string;
    agriculteurId: string;
};
export type AvisUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.IntFieldUpdateOperationsInput | number;
    commentaire?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    auteur?: Prisma.UtilisateurUpdateOneRequiredWithoutAvisDonnesNestedInput;
    agriculteur?: Prisma.UtilisateurUpdateOneRequiredWithoutAvisRecusNestedInput;
};
export type AvisUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.IntFieldUpdateOperationsInput | number;
    commentaire?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    auteurId?: Prisma.StringFieldUpdateOperationsInput | string;
    agriculteurId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AvisCreateManyInput = {
    id?: string;
    note: number;
    commentaire?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    auteurId: string;
    agriculteurId: string;
};
export type AvisUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.IntFieldUpdateOperationsInput | number;
    commentaire?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AvisUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.IntFieldUpdateOperationsInput | number;
    commentaire?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    auteurId?: Prisma.StringFieldUpdateOperationsInput | string;
    agriculteurId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AvisListRelationFilter = {
    every?: Prisma.AvisWhereInput;
    some?: Prisma.AvisWhereInput;
    none?: Prisma.AvisWhereInput;
};
export type AvisOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AvisAuteurIdAgriculteurIdCompoundUniqueInput = {
    auteurId: string;
    agriculteurId: string;
};
export type AvisCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    commentaire?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    auteurId?: Prisma.SortOrder;
    agriculteurId?: Prisma.SortOrder;
};
export type AvisAvgOrderByAggregateInput = {
    note?: Prisma.SortOrder;
};
export type AvisMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    commentaire?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    auteurId?: Prisma.SortOrder;
    agriculteurId?: Prisma.SortOrder;
};
export type AvisMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    commentaire?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    auteurId?: Prisma.SortOrder;
    agriculteurId?: Prisma.SortOrder;
};
export type AvisSumOrderByAggregateInput = {
    note?: Prisma.SortOrder;
};
export type AvisCreateNestedManyWithoutAuteurInput = {
    create?: Prisma.XOR<Prisma.AvisCreateWithoutAuteurInput, Prisma.AvisUncheckedCreateWithoutAuteurInput> | Prisma.AvisCreateWithoutAuteurInput[] | Prisma.AvisUncheckedCreateWithoutAuteurInput[];
    connectOrCreate?: Prisma.AvisCreateOrConnectWithoutAuteurInput | Prisma.AvisCreateOrConnectWithoutAuteurInput[];
    createMany?: Prisma.AvisCreateManyAuteurInputEnvelope;
    connect?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
};
export type AvisCreateNestedManyWithoutAgriculteurInput = {
    create?: Prisma.XOR<Prisma.AvisCreateWithoutAgriculteurInput, Prisma.AvisUncheckedCreateWithoutAgriculteurInput> | Prisma.AvisCreateWithoutAgriculteurInput[] | Prisma.AvisUncheckedCreateWithoutAgriculteurInput[];
    connectOrCreate?: Prisma.AvisCreateOrConnectWithoutAgriculteurInput | Prisma.AvisCreateOrConnectWithoutAgriculteurInput[];
    createMany?: Prisma.AvisCreateManyAgriculteurInputEnvelope;
    connect?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
};
export type AvisUncheckedCreateNestedManyWithoutAuteurInput = {
    create?: Prisma.XOR<Prisma.AvisCreateWithoutAuteurInput, Prisma.AvisUncheckedCreateWithoutAuteurInput> | Prisma.AvisCreateWithoutAuteurInput[] | Prisma.AvisUncheckedCreateWithoutAuteurInput[];
    connectOrCreate?: Prisma.AvisCreateOrConnectWithoutAuteurInput | Prisma.AvisCreateOrConnectWithoutAuteurInput[];
    createMany?: Prisma.AvisCreateManyAuteurInputEnvelope;
    connect?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
};
export type AvisUncheckedCreateNestedManyWithoutAgriculteurInput = {
    create?: Prisma.XOR<Prisma.AvisCreateWithoutAgriculteurInput, Prisma.AvisUncheckedCreateWithoutAgriculteurInput> | Prisma.AvisCreateWithoutAgriculteurInput[] | Prisma.AvisUncheckedCreateWithoutAgriculteurInput[];
    connectOrCreate?: Prisma.AvisCreateOrConnectWithoutAgriculteurInput | Prisma.AvisCreateOrConnectWithoutAgriculteurInput[];
    createMany?: Prisma.AvisCreateManyAgriculteurInputEnvelope;
    connect?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
};
export type AvisUpdateManyWithoutAuteurNestedInput = {
    create?: Prisma.XOR<Prisma.AvisCreateWithoutAuteurInput, Prisma.AvisUncheckedCreateWithoutAuteurInput> | Prisma.AvisCreateWithoutAuteurInput[] | Prisma.AvisUncheckedCreateWithoutAuteurInput[];
    connectOrCreate?: Prisma.AvisCreateOrConnectWithoutAuteurInput | Prisma.AvisCreateOrConnectWithoutAuteurInput[];
    upsert?: Prisma.AvisUpsertWithWhereUniqueWithoutAuteurInput | Prisma.AvisUpsertWithWhereUniqueWithoutAuteurInput[];
    createMany?: Prisma.AvisCreateManyAuteurInputEnvelope;
    set?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    disconnect?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    delete?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    connect?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    update?: Prisma.AvisUpdateWithWhereUniqueWithoutAuteurInput | Prisma.AvisUpdateWithWhereUniqueWithoutAuteurInput[];
    updateMany?: Prisma.AvisUpdateManyWithWhereWithoutAuteurInput | Prisma.AvisUpdateManyWithWhereWithoutAuteurInput[];
    deleteMany?: Prisma.AvisScalarWhereInput | Prisma.AvisScalarWhereInput[];
};
export type AvisUpdateManyWithoutAgriculteurNestedInput = {
    create?: Prisma.XOR<Prisma.AvisCreateWithoutAgriculteurInput, Prisma.AvisUncheckedCreateWithoutAgriculteurInput> | Prisma.AvisCreateWithoutAgriculteurInput[] | Prisma.AvisUncheckedCreateWithoutAgriculteurInput[];
    connectOrCreate?: Prisma.AvisCreateOrConnectWithoutAgriculteurInput | Prisma.AvisCreateOrConnectWithoutAgriculteurInput[];
    upsert?: Prisma.AvisUpsertWithWhereUniqueWithoutAgriculteurInput | Prisma.AvisUpsertWithWhereUniqueWithoutAgriculteurInput[];
    createMany?: Prisma.AvisCreateManyAgriculteurInputEnvelope;
    set?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    disconnect?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    delete?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    connect?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    update?: Prisma.AvisUpdateWithWhereUniqueWithoutAgriculteurInput | Prisma.AvisUpdateWithWhereUniqueWithoutAgriculteurInput[];
    updateMany?: Prisma.AvisUpdateManyWithWhereWithoutAgriculteurInput | Prisma.AvisUpdateManyWithWhereWithoutAgriculteurInput[];
    deleteMany?: Prisma.AvisScalarWhereInput | Prisma.AvisScalarWhereInput[];
};
export type AvisUncheckedUpdateManyWithoutAuteurNestedInput = {
    create?: Prisma.XOR<Prisma.AvisCreateWithoutAuteurInput, Prisma.AvisUncheckedCreateWithoutAuteurInput> | Prisma.AvisCreateWithoutAuteurInput[] | Prisma.AvisUncheckedCreateWithoutAuteurInput[];
    connectOrCreate?: Prisma.AvisCreateOrConnectWithoutAuteurInput | Prisma.AvisCreateOrConnectWithoutAuteurInput[];
    upsert?: Prisma.AvisUpsertWithWhereUniqueWithoutAuteurInput | Prisma.AvisUpsertWithWhereUniqueWithoutAuteurInput[];
    createMany?: Prisma.AvisCreateManyAuteurInputEnvelope;
    set?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    disconnect?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    delete?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    connect?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    update?: Prisma.AvisUpdateWithWhereUniqueWithoutAuteurInput | Prisma.AvisUpdateWithWhereUniqueWithoutAuteurInput[];
    updateMany?: Prisma.AvisUpdateManyWithWhereWithoutAuteurInput | Prisma.AvisUpdateManyWithWhereWithoutAuteurInput[];
    deleteMany?: Prisma.AvisScalarWhereInput | Prisma.AvisScalarWhereInput[];
};
export type AvisUncheckedUpdateManyWithoutAgriculteurNestedInput = {
    create?: Prisma.XOR<Prisma.AvisCreateWithoutAgriculteurInput, Prisma.AvisUncheckedCreateWithoutAgriculteurInput> | Prisma.AvisCreateWithoutAgriculteurInput[] | Prisma.AvisUncheckedCreateWithoutAgriculteurInput[];
    connectOrCreate?: Prisma.AvisCreateOrConnectWithoutAgriculteurInput | Prisma.AvisCreateOrConnectWithoutAgriculteurInput[];
    upsert?: Prisma.AvisUpsertWithWhereUniqueWithoutAgriculteurInput | Prisma.AvisUpsertWithWhereUniqueWithoutAgriculteurInput[];
    createMany?: Prisma.AvisCreateManyAgriculteurInputEnvelope;
    set?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    disconnect?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    delete?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    connect?: Prisma.AvisWhereUniqueInput | Prisma.AvisWhereUniqueInput[];
    update?: Prisma.AvisUpdateWithWhereUniqueWithoutAgriculteurInput | Prisma.AvisUpdateWithWhereUniqueWithoutAgriculteurInput[];
    updateMany?: Prisma.AvisUpdateManyWithWhereWithoutAgriculteurInput | Prisma.AvisUpdateManyWithWhereWithoutAgriculteurInput[];
    deleteMany?: Prisma.AvisScalarWhereInput | Prisma.AvisScalarWhereInput[];
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type AvisCreateWithoutAuteurInput = {
    id?: string;
    note: number;
    commentaire?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    agriculteur: Prisma.UtilisateurCreateNestedOneWithoutAvisRecusInput;
};
export type AvisUncheckedCreateWithoutAuteurInput = {
    id?: string;
    note: number;
    commentaire?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    agriculteurId: string;
};
export type AvisCreateOrConnectWithoutAuteurInput = {
    where: Prisma.AvisWhereUniqueInput;
    create: Prisma.XOR<Prisma.AvisCreateWithoutAuteurInput, Prisma.AvisUncheckedCreateWithoutAuteurInput>;
};
export type AvisCreateManyAuteurInputEnvelope = {
    data: Prisma.AvisCreateManyAuteurInput | Prisma.AvisCreateManyAuteurInput[];
    skipDuplicates?: boolean;
};
export type AvisCreateWithoutAgriculteurInput = {
    id?: string;
    note: number;
    commentaire?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    auteur: Prisma.UtilisateurCreateNestedOneWithoutAvisDonnesInput;
};
export type AvisUncheckedCreateWithoutAgriculteurInput = {
    id?: string;
    note: number;
    commentaire?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    auteurId: string;
};
export type AvisCreateOrConnectWithoutAgriculteurInput = {
    where: Prisma.AvisWhereUniqueInput;
    create: Prisma.XOR<Prisma.AvisCreateWithoutAgriculteurInput, Prisma.AvisUncheckedCreateWithoutAgriculteurInput>;
};
export type AvisCreateManyAgriculteurInputEnvelope = {
    data: Prisma.AvisCreateManyAgriculteurInput | Prisma.AvisCreateManyAgriculteurInput[];
    skipDuplicates?: boolean;
};
export type AvisUpsertWithWhereUniqueWithoutAuteurInput = {
    where: Prisma.AvisWhereUniqueInput;
    update: Prisma.XOR<Prisma.AvisUpdateWithoutAuteurInput, Prisma.AvisUncheckedUpdateWithoutAuteurInput>;
    create: Prisma.XOR<Prisma.AvisCreateWithoutAuteurInput, Prisma.AvisUncheckedCreateWithoutAuteurInput>;
};
export type AvisUpdateWithWhereUniqueWithoutAuteurInput = {
    where: Prisma.AvisWhereUniqueInput;
    data: Prisma.XOR<Prisma.AvisUpdateWithoutAuteurInput, Prisma.AvisUncheckedUpdateWithoutAuteurInput>;
};
export type AvisUpdateManyWithWhereWithoutAuteurInput = {
    where: Prisma.AvisScalarWhereInput;
    data: Prisma.XOR<Prisma.AvisUpdateManyMutationInput, Prisma.AvisUncheckedUpdateManyWithoutAuteurInput>;
};
export type AvisScalarWhereInput = {
    AND?: Prisma.AvisScalarWhereInput | Prisma.AvisScalarWhereInput[];
    OR?: Prisma.AvisScalarWhereInput[];
    NOT?: Prisma.AvisScalarWhereInput | Prisma.AvisScalarWhereInput[];
    id?: Prisma.StringFilter<"Avis"> | string;
    note?: Prisma.IntFilter<"Avis"> | number;
    commentaire?: Prisma.StringNullableFilter<"Avis"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Avis"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Avis"> | Date | string;
    auteurId?: Prisma.StringFilter<"Avis"> | string;
    agriculteurId?: Prisma.StringFilter<"Avis"> | string;
};
export type AvisUpsertWithWhereUniqueWithoutAgriculteurInput = {
    where: Prisma.AvisWhereUniqueInput;
    update: Prisma.XOR<Prisma.AvisUpdateWithoutAgriculteurInput, Prisma.AvisUncheckedUpdateWithoutAgriculteurInput>;
    create: Prisma.XOR<Prisma.AvisCreateWithoutAgriculteurInput, Prisma.AvisUncheckedCreateWithoutAgriculteurInput>;
};
export type AvisUpdateWithWhereUniqueWithoutAgriculteurInput = {
    where: Prisma.AvisWhereUniqueInput;
    data: Prisma.XOR<Prisma.AvisUpdateWithoutAgriculteurInput, Prisma.AvisUncheckedUpdateWithoutAgriculteurInput>;
};
export type AvisUpdateManyWithWhereWithoutAgriculteurInput = {
    where: Prisma.AvisScalarWhereInput;
    data: Prisma.XOR<Prisma.AvisUpdateManyMutationInput, Prisma.AvisUncheckedUpdateManyWithoutAgriculteurInput>;
};
export type AvisCreateManyAuteurInput = {
    id?: string;
    note: number;
    commentaire?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    agriculteurId: string;
};
export type AvisCreateManyAgriculteurInput = {
    id?: string;
    note: number;
    commentaire?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    auteurId: string;
};
export type AvisUpdateWithoutAuteurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.IntFieldUpdateOperationsInput | number;
    commentaire?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    agriculteur?: Prisma.UtilisateurUpdateOneRequiredWithoutAvisRecusNestedInput;
};
export type AvisUncheckedUpdateWithoutAuteurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.IntFieldUpdateOperationsInput | number;
    commentaire?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    agriculteurId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AvisUncheckedUpdateManyWithoutAuteurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.IntFieldUpdateOperationsInput | number;
    commentaire?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    agriculteurId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AvisUpdateWithoutAgriculteurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.IntFieldUpdateOperationsInput | number;
    commentaire?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    auteur?: Prisma.UtilisateurUpdateOneRequiredWithoutAvisDonnesNestedInput;
};
export type AvisUncheckedUpdateWithoutAgriculteurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.IntFieldUpdateOperationsInput | number;
    commentaire?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    auteurId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AvisUncheckedUpdateManyWithoutAgriculteurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.IntFieldUpdateOperationsInput | number;
    commentaire?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    auteurId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AvisSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    note?: boolean;
    commentaire?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    auteurId?: boolean;
    agriculteurId?: boolean;
    auteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    agriculteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["avis"]>;
export type AvisSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    note?: boolean;
    commentaire?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    auteurId?: boolean;
    agriculteurId?: boolean;
    auteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    agriculteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["avis"]>;
export type AvisSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    note?: boolean;
    commentaire?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    auteurId?: boolean;
    agriculteurId?: boolean;
    auteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    agriculteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["avis"]>;
export type AvisSelectScalar = {
    id?: boolean;
    note?: boolean;
    commentaire?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    auteurId?: boolean;
    agriculteurId?: boolean;
};
export type AvisOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "note" | "commentaire" | "createdAt" | "updatedAt" | "auteurId" | "agriculteurId", ExtArgs["result"]["avis"]>;
export type AvisInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    auteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    agriculteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
};
export type AvisIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    auteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    agriculteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
};
export type AvisIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    auteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    agriculteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
};
export type $AvisPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Avis";
    objects: {
        auteur: Prisma.$UtilisateurPayload<ExtArgs>;
        agriculteur: Prisma.$UtilisateurPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        note: number;
        commentaire: string | null;
        createdAt: Date;
        updatedAt: Date;
        auteurId: string;
        agriculteurId: string;
    }, ExtArgs["result"]["avis"]>;
    composites: {};
};
export type AvisGetPayload<S extends boolean | null | undefined | AvisDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AvisPayload, S>;
export type AvisCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AvisFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AvisCountAggregateInputType | true;
};
export interface AvisDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Avis'];
        meta: {
            name: 'Avis';
        };
    };
    /**
     * Find zero or one Avis that matches the filter.
     * @param {AvisFindUniqueArgs} args - Arguments to find a Avis
     * @example
     * // Get one Avis
     * const avis = await prisma.avis.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AvisFindUniqueArgs>(args: Prisma.SelectSubset<T, AvisFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AvisClient<runtime.Types.Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Avis that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AvisFindUniqueOrThrowArgs} args - Arguments to find a Avis
     * @example
     * // Get one Avis
     * const avis = await prisma.avis.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AvisFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AvisFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AvisClient<runtime.Types.Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Avis that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvisFindFirstArgs} args - Arguments to find a Avis
     * @example
     * // Get one Avis
     * const avis = await prisma.avis.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AvisFindFirstArgs>(args?: Prisma.SelectSubset<T, AvisFindFirstArgs<ExtArgs>>): Prisma.Prisma__AvisClient<runtime.Types.Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Avis that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvisFindFirstOrThrowArgs} args - Arguments to find a Avis
     * @example
     * // Get one Avis
     * const avis = await prisma.avis.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AvisFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AvisFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AvisClient<runtime.Types.Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Avis that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvisFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Avis
     * const avis = await prisma.avis.findMany()
     *
     * // Get first 10 Avis
     * const avis = await prisma.avis.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const avisWithIdOnly = await prisma.avis.findMany({ select: { id: true } })
     *
     */
    findMany<T extends AvisFindManyArgs>(args?: Prisma.SelectSubset<T, AvisFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Avis.
     * @param {AvisCreateArgs} args - Arguments to create a Avis.
     * @example
     * // Create one Avis
     * const Avis = await prisma.avis.create({
     *   data: {
     *     // ... data to create a Avis
     *   }
     * })
     *
     */
    create<T extends AvisCreateArgs>(args: Prisma.SelectSubset<T, AvisCreateArgs<ExtArgs>>): Prisma.Prisma__AvisClient<runtime.Types.Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Avis.
     * @param {AvisCreateManyArgs} args - Arguments to create many Avis.
     * @example
     * // Create many Avis
     * const avis = await prisma.avis.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends AvisCreateManyArgs>(args?: Prisma.SelectSubset<T, AvisCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Avis and returns the data saved in the database.
     * @param {AvisCreateManyAndReturnArgs} args - Arguments to create many Avis.
     * @example
     * // Create many Avis
     * const avis = await prisma.avis.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Avis and only return the `id`
     * const avisWithIdOnly = await prisma.avis.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends AvisCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AvisCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Avis.
     * @param {AvisDeleteArgs} args - Arguments to delete one Avis.
     * @example
     * // Delete one Avis
     * const Avis = await prisma.avis.delete({
     *   where: {
     *     // ... filter to delete one Avis
     *   }
     * })
     *
     */
    delete<T extends AvisDeleteArgs>(args: Prisma.SelectSubset<T, AvisDeleteArgs<ExtArgs>>): Prisma.Prisma__AvisClient<runtime.Types.Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Avis.
     * @param {AvisUpdateArgs} args - Arguments to update one Avis.
     * @example
     * // Update one Avis
     * const avis = await prisma.avis.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends AvisUpdateArgs>(args: Prisma.SelectSubset<T, AvisUpdateArgs<ExtArgs>>): Prisma.Prisma__AvisClient<runtime.Types.Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Avis.
     * @param {AvisDeleteManyArgs} args - Arguments to filter Avis to delete.
     * @example
     * // Delete a few Avis
     * const { count } = await prisma.avis.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends AvisDeleteManyArgs>(args?: Prisma.SelectSubset<T, AvisDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Avis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvisUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Avis
     * const avis = await prisma.avis.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends AvisUpdateManyArgs>(args: Prisma.SelectSubset<T, AvisUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Avis and returns the data updated in the database.
     * @param {AvisUpdateManyAndReturnArgs} args - Arguments to update many Avis.
     * @example
     * // Update many Avis
     * const avis = await prisma.avis.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Avis and only return the `id`
     * const avisWithIdOnly = await prisma.avis.updateManyAndReturn({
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
    updateManyAndReturn<T extends AvisUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AvisUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Avis.
     * @param {AvisUpsertArgs} args - Arguments to update or create a Avis.
     * @example
     * // Update or create a Avis
     * const avis = await prisma.avis.upsert({
     *   create: {
     *     // ... data to create a Avis
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Avis we want to update
     *   }
     * })
     */
    upsert<T extends AvisUpsertArgs>(args: Prisma.SelectSubset<T, AvisUpsertArgs<ExtArgs>>): Prisma.Prisma__AvisClient<runtime.Types.Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Avis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvisCountArgs} args - Arguments to filter Avis to count.
     * @example
     * // Count the number of Avis
     * const count = await prisma.avis.count({
     *   where: {
     *     // ... the filter for the Avis we want to count
     *   }
     * })
    **/
    count<T extends AvisCountArgs>(args?: Prisma.Subset<T, AvisCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AvisCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Avis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvisAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AvisAggregateArgs>(args: Prisma.Subset<T, AvisAggregateArgs>): Prisma.PrismaPromise<GetAvisAggregateType<T>>;
    /**
     * Group by Avis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvisGroupByArgs} args - Group by arguments.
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
    groupBy<T extends AvisGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AvisGroupByArgs['orderBy'];
    } : {
        orderBy?: AvisGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AvisGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAvisGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Avis model
     */
    readonly fields: AvisFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Avis.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__AvisClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    auteur<T extends Prisma.UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UtilisateurDefaultArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    agriculteur<T extends Prisma.UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UtilisateurDefaultArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the Avis model
 */
export interface AvisFieldRefs {
    readonly id: Prisma.FieldRef<"Avis", 'String'>;
    readonly note: Prisma.FieldRef<"Avis", 'Int'>;
    readonly commentaire: Prisma.FieldRef<"Avis", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Avis", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Avis", 'DateTime'>;
    readonly auteurId: Prisma.FieldRef<"Avis", 'String'>;
    readonly agriculteurId: Prisma.FieldRef<"Avis", 'String'>;
}
/**
 * Avis findUnique
 */
export type AvisFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: Prisma.AvisSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Avis
     */
    omit?: Prisma.AvisOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AvisInclude<ExtArgs> | null;
    /**
     * Filter, which Avis to fetch.
     */
    where: Prisma.AvisWhereUniqueInput;
};
/**
 * Avis findUniqueOrThrow
 */
export type AvisFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: Prisma.AvisSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Avis
     */
    omit?: Prisma.AvisOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AvisInclude<ExtArgs> | null;
    /**
     * Filter, which Avis to fetch.
     */
    where: Prisma.AvisWhereUniqueInput;
};
/**
 * Avis findFirst
 */
export type AvisFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: Prisma.AvisSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Avis
     */
    omit?: Prisma.AvisOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AvisInclude<ExtArgs> | null;
    /**
     * Filter, which Avis to fetch.
     */
    where?: Prisma.AvisWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Avis to fetch.
     */
    orderBy?: Prisma.AvisOrderByWithRelationInput | Prisma.AvisOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Avis.
     */
    cursor?: Prisma.AvisWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Avis from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Avis.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Avis.
     */
    distinct?: Prisma.AvisScalarFieldEnum | Prisma.AvisScalarFieldEnum[];
};
/**
 * Avis findFirstOrThrow
 */
export type AvisFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: Prisma.AvisSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Avis
     */
    omit?: Prisma.AvisOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AvisInclude<ExtArgs> | null;
    /**
     * Filter, which Avis to fetch.
     */
    where?: Prisma.AvisWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Avis to fetch.
     */
    orderBy?: Prisma.AvisOrderByWithRelationInput | Prisma.AvisOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Avis.
     */
    cursor?: Prisma.AvisWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Avis from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Avis.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Avis.
     */
    distinct?: Prisma.AvisScalarFieldEnum | Prisma.AvisScalarFieldEnum[];
};
/**
 * Avis findMany
 */
export type AvisFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: Prisma.AvisSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Avis
     */
    omit?: Prisma.AvisOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AvisInclude<ExtArgs> | null;
    /**
     * Filter, which Avis to fetch.
     */
    where?: Prisma.AvisWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Avis to fetch.
     */
    orderBy?: Prisma.AvisOrderByWithRelationInput | Prisma.AvisOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Avis.
     */
    cursor?: Prisma.AvisWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Avis from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Avis.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Avis.
     */
    distinct?: Prisma.AvisScalarFieldEnum | Prisma.AvisScalarFieldEnum[];
};
/**
 * Avis create
 */
export type AvisCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: Prisma.AvisSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Avis
     */
    omit?: Prisma.AvisOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AvisInclude<ExtArgs> | null;
    /**
     * The data needed to create a Avis.
     */
    data: Prisma.XOR<Prisma.AvisCreateInput, Prisma.AvisUncheckedCreateInput>;
};
/**
 * Avis createMany
 */
export type AvisCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Avis.
     */
    data: Prisma.AvisCreateManyInput | Prisma.AvisCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Avis createManyAndReturn
 */
export type AvisCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: Prisma.AvisSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Avis
     */
    omit?: Prisma.AvisOmit<ExtArgs> | null;
    /**
     * The data used to create many Avis.
     */
    data: Prisma.AvisCreateManyInput | Prisma.AvisCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AvisIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * Avis update
 */
export type AvisUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: Prisma.AvisSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Avis
     */
    omit?: Prisma.AvisOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AvisInclude<ExtArgs> | null;
    /**
     * The data needed to update a Avis.
     */
    data: Prisma.XOR<Prisma.AvisUpdateInput, Prisma.AvisUncheckedUpdateInput>;
    /**
     * Choose, which Avis to update.
     */
    where: Prisma.AvisWhereUniqueInput;
};
/**
 * Avis updateMany
 */
export type AvisUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Avis.
     */
    data: Prisma.XOR<Prisma.AvisUpdateManyMutationInput, Prisma.AvisUncheckedUpdateManyInput>;
    /**
     * Filter which Avis to update
     */
    where?: Prisma.AvisWhereInput;
    /**
     * Limit how many Avis to update.
     */
    limit?: number;
};
/**
 * Avis updateManyAndReturn
 */
export type AvisUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: Prisma.AvisSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Avis
     */
    omit?: Prisma.AvisOmit<ExtArgs> | null;
    /**
     * The data used to update Avis.
     */
    data: Prisma.XOR<Prisma.AvisUpdateManyMutationInput, Prisma.AvisUncheckedUpdateManyInput>;
    /**
     * Filter which Avis to update
     */
    where?: Prisma.AvisWhereInput;
    /**
     * Limit how many Avis to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AvisIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * Avis upsert
 */
export type AvisUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: Prisma.AvisSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Avis
     */
    omit?: Prisma.AvisOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AvisInclude<ExtArgs> | null;
    /**
     * The filter to search for the Avis to update in case it exists.
     */
    where: Prisma.AvisWhereUniqueInput;
    /**
     * In case the Avis found by the `where` argument doesn't exist, create a new Avis with this data.
     */
    create: Prisma.XOR<Prisma.AvisCreateInput, Prisma.AvisUncheckedCreateInput>;
    /**
     * In case the Avis was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.AvisUpdateInput, Prisma.AvisUncheckedUpdateInput>;
};
/**
 * Avis delete
 */
export type AvisDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: Prisma.AvisSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Avis
     */
    omit?: Prisma.AvisOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AvisInclude<ExtArgs> | null;
    /**
     * Filter which Avis to delete.
     */
    where: Prisma.AvisWhereUniqueInput;
};
/**
 * Avis deleteMany
 */
export type AvisDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Avis to delete
     */
    where?: Prisma.AvisWhereInput;
    /**
     * Limit how many Avis to delete.
     */
    limit?: number;
};
/**
 * Avis without action
 */
export type AvisDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: Prisma.AvisSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Avis
     */
    omit?: Prisma.AvisOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AvisInclude<ExtArgs> | null;
};
//# sourceMappingURL=Avis.d.ts.map