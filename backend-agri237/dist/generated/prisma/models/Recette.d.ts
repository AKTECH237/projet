import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model Recette
 *
 */
export type RecetteModel = runtime.Types.Result.DefaultSelection<Prisma.$RecettePayload>;
export type AggregateRecette = {
    _count: RecetteCountAggregateOutputType | null;
    _avg: RecetteAvgAggregateOutputType | null;
    _sum: RecetteSumAggregateOutputType | null;
    _min: RecetteMinAggregateOutputType | null;
    _max: RecetteMaxAggregateOutputType | null;
};
export type RecetteAvgAggregateOutputType = {
    montant: runtime.Decimal | null;
};
export type RecetteSumAggregateOutputType = {
    montant: runtime.Decimal | null;
};
export type RecetteMinAggregateOutputType = {
    id: string | null;
    libelle: string | null;
    montant: runtime.Decimal | null;
    categorie: string | null;
    description: string | null;
    date: Date | null;
    createdAt: Date | null;
    utilisateurId: string | null;
    produitId: string | null;
};
export type RecetteMaxAggregateOutputType = {
    id: string | null;
    libelle: string | null;
    montant: runtime.Decimal | null;
    categorie: string | null;
    description: string | null;
    date: Date | null;
    createdAt: Date | null;
    utilisateurId: string | null;
    produitId: string | null;
};
export type RecetteCountAggregateOutputType = {
    id: number;
    libelle: number;
    montant: number;
    categorie: number;
    description: number;
    date: number;
    createdAt: number;
    utilisateurId: number;
    produitId: number;
    _all: number;
};
export type RecetteAvgAggregateInputType = {
    montant?: true;
};
export type RecetteSumAggregateInputType = {
    montant?: true;
};
export type RecetteMinAggregateInputType = {
    id?: true;
    libelle?: true;
    montant?: true;
    categorie?: true;
    description?: true;
    date?: true;
    createdAt?: true;
    utilisateurId?: true;
    produitId?: true;
};
export type RecetteMaxAggregateInputType = {
    id?: true;
    libelle?: true;
    montant?: true;
    categorie?: true;
    description?: true;
    date?: true;
    createdAt?: true;
    utilisateurId?: true;
    produitId?: true;
};
export type RecetteCountAggregateInputType = {
    id?: true;
    libelle?: true;
    montant?: true;
    categorie?: true;
    description?: true;
    date?: true;
    createdAt?: true;
    utilisateurId?: true;
    produitId?: true;
    _all?: true;
};
export type RecetteAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Recette to aggregate.
     */
    where?: Prisma.RecetteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Recettes to fetch.
     */
    orderBy?: Prisma.RecetteOrderByWithRelationInput | Prisma.RecetteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.RecetteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Recettes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Recettes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Recettes
    **/
    _count?: true | RecetteCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: RecetteAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: RecetteSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: RecetteMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: RecetteMaxAggregateInputType;
};
export type GetRecetteAggregateType<T extends RecetteAggregateArgs> = {
    [P in keyof T & keyof AggregateRecette]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRecette[P]> : Prisma.GetScalarType<T[P], AggregateRecette[P]>;
};
export type RecetteGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecetteWhereInput;
    orderBy?: Prisma.RecetteOrderByWithAggregationInput | Prisma.RecetteOrderByWithAggregationInput[];
    by: Prisma.RecetteScalarFieldEnum[] | Prisma.RecetteScalarFieldEnum;
    having?: Prisma.RecetteScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RecetteCountAggregateInputType | true;
    _avg?: RecetteAvgAggregateInputType;
    _sum?: RecetteSumAggregateInputType;
    _min?: RecetteMinAggregateInputType;
    _max?: RecetteMaxAggregateInputType;
};
export type RecetteGroupByOutputType = {
    id: string;
    libelle: string;
    montant: runtime.Decimal;
    categorie: string | null;
    description: string | null;
    date: Date;
    createdAt: Date;
    utilisateurId: string;
    produitId: string | null;
    _count: RecetteCountAggregateOutputType | null;
    _avg: RecetteAvgAggregateOutputType | null;
    _sum: RecetteSumAggregateOutputType | null;
    _min: RecetteMinAggregateOutputType | null;
    _max: RecetteMaxAggregateOutputType | null;
};
export type GetRecetteGroupByPayload<T extends RecetteGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RecetteGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RecetteGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RecetteGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RecetteGroupByOutputType[P]>;
}>>;
export type RecetteWhereInput = {
    AND?: Prisma.RecetteWhereInput | Prisma.RecetteWhereInput[];
    OR?: Prisma.RecetteWhereInput[];
    NOT?: Prisma.RecetteWhereInput | Prisma.RecetteWhereInput[];
    id?: Prisma.StringFilter<"Recette"> | string;
    libelle?: Prisma.StringFilter<"Recette"> | string;
    montant?: Prisma.DecimalFilter<"Recette"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: Prisma.StringNullableFilter<"Recette"> | string | null;
    description?: Prisma.StringNullableFilter<"Recette"> | string | null;
    date?: Prisma.DateTimeFilter<"Recette"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"Recette"> | Date | string;
    utilisateurId?: Prisma.StringFilter<"Recette"> | string;
    produitId?: Prisma.StringNullableFilter<"Recette"> | string | null;
    utilisateur?: Prisma.XOR<Prisma.UtilisateurScalarRelationFilter, Prisma.UtilisateurWhereInput>;
    produit?: Prisma.XOR<Prisma.ProduitNullableScalarRelationFilter, Prisma.ProduitWhereInput> | null;
};
export type RecetteOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    libelle?: Prisma.SortOrder;
    montant?: Prisma.SortOrder;
    categorie?: Prisma.SortOrderInput | Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    date?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    utilisateurId?: Prisma.SortOrder;
    produitId?: Prisma.SortOrderInput | Prisma.SortOrder;
    utilisateur?: Prisma.UtilisateurOrderByWithRelationInput;
    produit?: Prisma.ProduitOrderByWithRelationInput;
};
export type RecetteWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.RecetteWhereInput | Prisma.RecetteWhereInput[];
    OR?: Prisma.RecetteWhereInput[];
    NOT?: Prisma.RecetteWhereInput | Prisma.RecetteWhereInput[];
    libelle?: Prisma.StringFilter<"Recette"> | string;
    montant?: Prisma.DecimalFilter<"Recette"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: Prisma.StringNullableFilter<"Recette"> | string | null;
    description?: Prisma.StringNullableFilter<"Recette"> | string | null;
    date?: Prisma.DateTimeFilter<"Recette"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"Recette"> | Date | string;
    utilisateurId?: Prisma.StringFilter<"Recette"> | string;
    produitId?: Prisma.StringNullableFilter<"Recette"> | string | null;
    utilisateur?: Prisma.XOR<Prisma.UtilisateurScalarRelationFilter, Prisma.UtilisateurWhereInput>;
    produit?: Prisma.XOR<Prisma.ProduitNullableScalarRelationFilter, Prisma.ProduitWhereInput> | null;
}, "id">;
export type RecetteOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    libelle?: Prisma.SortOrder;
    montant?: Prisma.SortOrder;
    categorie?: Prisma.SortOrderInput | Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    date?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    utilisateurId?: Prisma.SortOrder;
    produitId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.RecetteCountOrderByAggregateInput;
    _avg?: Prisma.RecetteAvgOrderByAggregateInput;
    _max?: Prisma.RecetteMaxOrderByAggregateInput;
    _min?: Prisma.RecetteMinOrderByAggregateInput;
    _sum?: Prisma.RecetteSumOrderByAggregateInput;
};
export type RecetteScalarWhereWithAggregatesInput = {
    AND?: Prisma.RecetteScalarWhereWithAggregatesInput | Prisma.RecetteScalarWhereWithAggregatesInput[];
    OR?: Prisma.RecetteScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RecetteScalarWhereWithAggregatesInput | Prisma.RecetteScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Recette"> | string;
    libelle?: Prisma.StringWithAggregatesFilter<"Recette"> | string;
    montant?: Prisma.DecimalWithAggregatesFilter<"Recette"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: Prisma.StringNullableWithAggregatesFilter<"Recette"> | string | null;
    description?: Prisma.StringNullableWithAggregatesFilter<"Recette"> | string | null;
    date?: Prisma.DateTimeWithAggregatesFilter<"Recette"> | Date | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Recette"> | Date | string;
    utilisateurId?: Prisma.StringWithAggregatesFilter<"Recette"> | string;
    produitId?: Prisma.StringNullableWithAggregatesFilter<"Recette"> | string | null;
};
export type RecetteCreateInput = {
    id?: string;
    libelle: string;
    montant: runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: string | null;
    description?: string | null;
    date?: Date | string;
    createdAt?: Date | string;
    utilisateur: Prisma.UtilisateurCreateNestedOneWithoutRecettesInput;
    produit?: Prisma.ProduitCreateNestedOneWithoutRecettesInput;
};
export type RecetteUncheckedCreateInput = {
    id?: string;
    libelle: string;
    montant: runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: string | null;
    description?: string | null;
    date?: Date | string;
    createdAt?: Date | string;
    utilisateurId: string;
    produitId?: string | null;
};
export type RecetteUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    libelle?: Prisma.StringFieldUpdateOperationsInput | string;
    montant?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    utilisateur?: Prisma.UtilisateurUpdateOneRequiredWithoutRecettesNestedInput;
    produit?: Prisma.ProduitUpdateOneWithoutRecettesNestedInput;
};
export type RecetteUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    libelle?: Prisma.StringFieldUpdateOperationsInput | string;
    montant?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    utilisateurId?: Prisma.StringFieldUpdateOperationsInput | string;
    produitId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type RecetteCreateManyInput = {
    id?: string;
    libelle: string;
    montant: runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: string | null;
    description?: string | null;
    date?: Date | string;
    createdAt?: Date | string;
    utilisateurId: string;
    produitId?: string | null;
};
export type RecetteUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    libelle?: Prisma.StringFieldUpdateOperationsInput | string;
    montant?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RecetteUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    libelle?: Prisma.StringFieldUpdateOperationsInput | string;
    montant?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    utilisateurId?: Prisma.StringFieldUpdateOperationsInput | string;
    produitId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type RecetteListRelationFilter = {
    every?: Prisma.RecetteWhereInput;
    some?: Prisma.RecetteWhereInput;
    none?: Prisma.RecetteWhereInput;
};
export type RecetteOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RecetteCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    libelle?: Prisma.SortOrder;
    montant?: Prisma.SortOrder;
    categorie?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    date?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    utilisateurId?: Prisma.SortOrder;
    produitId?: Prisma.SortOrder;
};
export type RecetteAvgOrderByAggregateInput = {
    montant?: Prisma.SortOrder;
};
export type RecetteMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    libelle?: Prisma.SortOrder;
    montant?: Prisma.SortOrder;
    categorie?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    date?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    utilisateurId?: Prisma.SortOrder;
    produitId?: Prisma.SortOrder;
};
export type RecetteMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    libelle?: Prisma.SortOrder;
    montant?: Prisma.SortOrder;
    categorie?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    date?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    utilisateurId?: Prisma.SortOrder;
    produitId?: Prisma.SortOrder;
};
export type RecetteSumOrderByAggregateInput = {
    montant?: Prisma.SortOrder;
};
export type RecetteCreateNestedManyWithoutUtilisateurInput = {
    create?: Prisma.XOR<Prisma.RecetteCreateWithoutUtilisateurInput, Prisma.RecetteUncheckedCreateWithoutUtilisateurInput> | Prisma.RecetteCreateWithoutUtilisateurInput[] | Prisma.RecetteUncheckedCreateWithoutUtilisateurInput[];
    connectOrCreate?: Prisma.RecetteCreateOrConnectWithoutUtilisateurInput | Prisma.RecetteCreateOrConnectWithoutUtilisateurInput[];
    createMany?: Prisma.RecetteCreateManyUtilisateurInputEnvelope;
    connect?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
};
export type RecetteUncheckedCreateNestedManyWithoutUtilisateurInput = {
    create?: Prisma.XOR<Prisma.RecetteCreateWithoutUtilisateurInput, Prisma.RecetteUncheckedCreateWithoutUtilisateurInput> | Prisma.RecetteCreateWithoutUtilisateurInput[] | Prisma.RecetteUncheckedCreateWithoutUtilisateurInput[];
    connectOrCreate?: Prisma.RecetteCreateOrConnectWithoutUtilisateurInput | Prisma.RecetteCreateOrConnectWithoutUtilisateurInput[];
    createMany?: Prisma.RecetteCreateManyUtilisateurInputEnvelope;
    connect?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
};
export type RecetteUpdateManyWithoutUtilisateurNestedInput = {
    create?: Prisma.XOR<Prisma.RecetteCreateWithoutUtilisateurInput, Prisma.RecetteUncheckedCreateWithoutUtilisateurInput> | Prisma.RecetteCreateWithoutUtilisateurInput[] | Prisma.RecetteUncheckedCreateWithoutUtilisateurInput[];
    connectOrCreate?: Prisma.RecetteCreateOrConnectWithoutUtilisateurInput | Prisma.RecetteCreateOrConnectWithoutUtilisateurInput[];
    upsert?: Prisma.RecetteUpsertWithWhereUniqueWithoutUtilisateurInput | Prisma.RecetteUpsertWithWhereUniqueWithoutUtilisateurInput[];
    createMany?: Prisma.RecetteCreateManyUtilisateurInputEnvelope;
    set?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    disconnect?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    delete?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    connect?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    update?: Prisma.RecetteUpdateWithWhereUniqueWithoutUtilisateurInput | Prisma.RecetteUpdateWithWhereUniqueWithoutUtilisateurInput[];
    updateMany?: Prisma.RecetteUpdateManyWithWhereWithoutUtilisateurInput | Prisma.RecetteUpdateManyWithWhereWithoutUtilisateurInput[];
    deleteMany?: Prisma.RecetteScalarWhereInput | Prisma.RecetteScalarWhereInput[];
};
export type RecetteUncheckedUpdateManyWithoutUtilisateurNestedInput = {
    create?: Prisma.XOR<Prisma.RecetteCreateWithoutUtilisateurInput, Prisma.RecetteUncheckedCreateWithoutUtilisateurInput> | Prisma.RecetteCreateWithoutUtilisateurInput[] | Prisma.RecetteUncheckedCreateWithoutUtilisateurInput[];
    connectOrCreate?: Prisma.RecetteCreateOrConnectWithoutUtilisateurInput | Prisma.RecetteCreateOrConnectWithoutUtilisateurInput[];
    upsert?: Prisma.RecetteUpsertWithWhereUniqueWithoutUtilisateurInput | Prisma.RecetteUpsertWithWhereUniqueWithoutUtilisateurInput[];
    createMany?: Prisma.RecetteCreateManyUtilisateurInputEnvelope;
    set?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    disconnect?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    delete?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    connect?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    update?: Prisma.RecetteUpdateWithWhereUniqueWithoutUtilisateurInput | Prisma.RecetteUpdateWithWhereUniqueWithoutUtilisateurInput[];
    updateMany?: Prisma.RecetteUpdateManyWithWhereWithoutUtilisateurInput | Prisma.RecetteUpdateManyWithWhereWithoutUtilisateurInput[];
    deleteMany?: Prisma.RecetteScalarWhereInput | Prisma.RecetteScalarWhereInput[];
};
export type RecetteCreateNestedManyWithoutProduitInput = {
    create?: Prisma.XOR<Prisma.RecetteCreateWithoutProduitInput, Prisma.RecetteUncheckedCreateWithoutProduitInput> | Prisma.RecetteCreateWithoutProduitInput[] | Prisma.RecetteUncheckedCreateWithoutProduitInput[];
    connectOrCreate?: Prisma.RecetteCreateOrConnectWithoutProduitInput | Prisma.RecetteCreateOrConnectWithoutProduitInput[];
    createMany?: Prisma.RecetteCreateManyProduitInputEnvelope;
    connect?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
};
export type RecetteUncheckedCreateNestedManyWithoutProduitInput = {
    create?: Prisma.XOR<Prisma.RecetteCreateWithoutProduitInput, Prisma.RecetteUncheckedCreateWithoutProduitInput> | Prisma.RecetteCreateWithoutProduitInput[] | Prisma.RecetteUncheckedCreateWithoutProduitInput[];
    connectOrCreate?: Prisma.RecetteCreateOrConnectWithoutProduitInput | Prisma.RecetteCreateOrConnectWithoutProduitInput[];
    createMany?: Prisma.RecetteCreateManyProduitInputEnvelope;
    connect?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
};
export type RecetteUpdateManyWithoutProduitNestedInput = {
    create?: Prisma.XOR<Prisma.RecetteCreateWithoutProduitInput, Prisma.RecetteUncheckedCreateWithoutProduitInput> | Prisma.RecetteCreateWithoutProduitInput[] | Prisma.RecetteUncheckedCreateWithoutProduitInput[];
    connectOrCreate?: Prisma.RecetteCreateOrConnectWithoutProduitInput | Prisma.RecetteCreateOrConnectWithoutProduitInput[];
    upsert?: Prisma.RecetteUpsertWithWhereUniqueWithoutProduitInput | Prisma.RecetteUpsertWithWhereUniqueWithoutProduitInput[];
    createMany?: Prisma.RecetteCreateManyProduitInputEnvelope;
    set?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    disconnect?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    delete?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    connect?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    update?: Prisma.RecetteUpdateWithWhereUniqueWithoutProduitInput | Prisma.RecetteUpdateWithWhereUniqueWithoutProduitInput[];
    updateMany?: Prisma.RecetteUpdateManyWithWhereWithoutProduitInput | Prisma.RecetteUpdateManyWithWhereWithoutProduitInput[];
    deleteMany?: Prisma.RecetteScalarWhereInput | Prisma.RecetteScalarWhereInput[];
};
export type RecetteUncheckedUpdateManyWithoutProduitNestedInput = {
    create?: Prisma.XOR<Prisma.RecetteCreateWithoutProduitInput, Prisma.RecetteUncheckedCreateWithoutProduitInput> | Prisma.RecetteCreateWithoutProduitInput[] | Prisma.RecetteUncheckedCreateWithoutProduitInput[];
    connectOrCreate?: Prisma.RecetteCreateOrConnectWithoutProduitInput | Prisma.RecetteCreateOrConnectWithoutProduitInput[];
    upsert?: Prisma.RecetteUpsertWithWhereUniqueWithoutProduitInput | Prisma.RecetteUpsertWithWhereUniqueWithoutProduitInput[];
    createMany?: Prisma.RecetteCreateManyProduitInputEnvelope;
    set?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    disconnect?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    delete?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    connect?: Prisma.RecetteWhereUniqueInput | Prisma.RecetteWhereUniqueInput[];
    update?: Prisma.RecetteUpdateWithWhereUniqueWithoutProduitInput | Prisma.RecetteUpdateWithWhereUniqueWithoutProduitInput[];
    updateMany?: Prisma.RecetteUpdateManyWithWhereWithoutProduitInput | Prisma.RecetteUpdateManyWithWhereWithoutProduitInput[];
    deleteMany?: Prisma.RecetteScalarWhereInput | Prisma.RecetteScalarWhereInput[];
};
export type RecetteCreateWithoutUtilisateurInput = {
    id?: string;
    libelle: string;
    montant: runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: string | null;
    description?: string | null;
    date?: Date | string;
    createdAt?: Date | string;
    produit?: Prisma.ProduitCreateNestedOneWithoutRecettesInput;
};
export type RecetteUncheckedCreateWithoutUtilisateurInput = {
    id?: string;
    libelle: string;
    montant: runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: string | null;
    description?: string | null;
    date?: Date | string;
    createdAt?: Date | string;
    produitId?: string | null;
};
export type RecetteCreateOrConnectWithoutUtilisateurInput = {
    where: Prisma.RecetteWhereUniqueInput;
    create: Prisma.XOR<Prisma.RecetteCreateWithoutUtilisateurInput, Prisma.RecetteUncheckedCreateWithoutUtilisateurInput>;
};
export type RecetteCreateManyUtilisateurInputEnvelope = {
    data: Prisma.RecetteCreateManyUtilisateurInput | Prisma.RecetteCreateManyUtilisateurInput[];
    skipDuplicates?: boolean;
};
export type RecetteUpsertWithWhereUniqueWithoutUtilisateurInput = {
    where: Prisma.RecetteWhereUniqueInput;
    update: Prisma.XOR<Prisma.RecetteUpdateWithoutUtilisateurInput, Prisma.RecetteUncheckedUpdateWithoutUtilisateurInput>;
    create: Prisma.XOR<Prisma.RecetteCreateWithoutUtilisateurInput, Prisma.RecetteUncheckedCreateWithoutUtilisateurInput>;
};
export type RecetteUpdateWithWhereUniqueWithoutUtilisateurInput = {
    where: Prisma.RecetteWhereUniqueInput;
    data: Prisma.XOR<Prisma.RecetteUpdateWithoutUtilisateurInput, Prisma.RecetteUncheckedUpdateWithoutUtilisateurInput>;
};
export type RecetteUpdateManyWithWhereWithoutUtilisateurInput = {
    where: Prisma.RecetteScalarWhereInput;
    data: Prisma.XOR<Prisma.RecetteUpdateManyMutationInput, Prisma.RecetteUncheckedUpdateManyWithoutUtilisateurInput>;
};
export type RecetteScalarWhereInput = {
    AND?: Prisma.RecetteScalarWhereInput | Prisma.RecetteScalarWhereInput[];
    OR?: Prisma.RecetteScalarWhereInput[];
    NOT?: Prisma.RecetteScalarWhereInput | Prisma.RecetteScalarWhereInput[];
    id?: Prisma.StringFilter<"Recette"> | string;
    libelle?: Prisma.StringFilter<"Recette"> | string;
    montant?: Prisma.DecimalFilter<"Recette"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: Prisma.StringNullableFilter<"Recette"> | string | null;
    description?: Prisma.StringNullableFilter<"Recette"> | string | null;
    date?: Prisma.DateTimeFilter<"Recette"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"Recette"> | Date | string;
    utilisateurId?: Prisma.StringFilter<"Recette"> | string;
    produitId?: Prisma.StringNullableFilter<"Recette"> | string | null;
};
export type RecetteCreateWithoutProduitInput = {
    id?: string;
    libelle: string;
    montant: runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: string | null;
    description?: string | null;
    date?: Date | string;
    createdAt?: Date | string;
    utilisateur: Prisma.UtilisateurCreateNestedOneWithoutRecettesInput;
};
export type RecetteUncheckedCreateWithoutProduitInput = {
    id?: string;
    libelle: string;
    montant: runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: string | null;
    description?: string | null;
    date?: Date | string;
    createdAt?: Date | string;
    utilisateurId: string;
};
export type RecetteCreateOrConnectWithoutProduitInput = {
    where: Prisma.RecetteWhereUniqueInput;
    create: Prisma.XOR<Prisma.RecetteCreateWithoutProduitInput, Prisma.RecetteUncheckedCreateWithoutProduitInput>;
};
export type RecetteCreateManyProduitInputEnvelope = {
    data: Prisma.RecetteCreateManyProduitInput | Prisma.RecetteCreateManyProduitInput[];
    skipDuplicates?: boolean;
};
export type RecetteUpsertWithWhereUniqueWithoutProduitInput = {
    where: Prisma.RecetteWhereUniqueInput;
    update: Prisma.XOR<Prisma.RecetteUpdateWithoutProduitInput, Prisma.RecetteUncheckedUpdateWithoutProduitInput>;
    create: Prisma.XOR<Prisma.RecetteCreateWithoutProduitInput, Prisma.RecetteUncheckedCreateWithoutProduitInput>;
};
export type RecetteUpdateWithWhereUniqueWithoutProduitInput = {
    where: Prisma.RecetteWhereUniqueInput;
    data: Prisma.XOR<Prisma.RecetteUpdateWithoutProduitInput, Prisma.RecetteUncheckedUpdateWithoutProduitInput>;
};
export type RecetteUpdateManyWithWhereWithoutProduitInput = {
    where: Prisma.RecetteScalarWhereInput;
    data: Prisma.XOR<Prisma.RecetteUpdateManyMutationInput, Prisma.RecetteUncheckedUpdateManyWithoutProduitInput>;
};
export type RecetteCreateManyUtilisateurInput = {
    id?: string;
    libelle: string;
    montant: runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: string | null;
    description?: string | null;
    date?: Date | string;
    createdAt?: Date | string;
    produitId?: string | null;
};
export type RecetteUpdateWithoutUtilisateurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    libelle?: Prisma.StringFieldUpdateOperationsInput | string;
    montant?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produit?: Prisma.ProduitUpdateOneWithoutRecettesNestedInput;
};
export type RecetteUncheckedUpdateWithoutUtilisateurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    libelle?: Prisma.StringFieldUpdateOperationsInput | string;
    montant?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produitId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type RecetteUncheckedUpdateManyWithoutUtilisateurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    libelle?: Prisma.StringFieldUpdateOperationsInput | string;
    montant?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produitId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type RecetteCreateManyProduitInput = {
    id?: string;
    libelle: string;
    montant: runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: string | null;
    description?: string | null;
    date?: Date | string;
    createdAt?: Date | string;
    utilisateurId: string;
};
export type RecetteUpdateWithoutProduitInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    libelle?: Prisma.StringFieldUpdateOperationsInput | string;
    montant?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    utilisateur?: Prisma.UtilisateurUpdateOneRequiredWithoutRecettesNestedInput;
};
export type RecetteUncheckedUpdateWithoutProduitInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    libelle?: Prisma.StringFieldUpdateOperationsInput | string;
    montant?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    utilisateurId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RecetteUncheckedUpdateManyWithoutProduitInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    libelle?: Prisma.StringFieldUpdateOperationsInput | string;
    montant?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    categorie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    utilisateurId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RecetteSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    libelle?: boolean;
    montant?: boolean;
    categorie?: boolean;
    description?: boolean;
    date?: boolean;
    createdAt?: boolean;
    utilisateurId?: boolean;
    produitId?: boolean;
    utilisateur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    produit?: boolean | Prisma.Recette$produitArgs<ExtArgs>;
}, ExtArgs["result"]["recette"]>;
export type RecetteSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    libelle?: boolean;
    montant?: boolean;
    categorie?: boolean;
    description?: boolean;
    date?: boolean;
    createdAt?: boolean;
    utilisateurId?: boolean;
    produitId?: boolean;
    utilisateur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    produit?: boolean | Prisma.Recette$produitArgs<ExtArgs>;
}, ExtArgs["result"]["recette"]>;
export type RecetteSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    libelle?: boolean;
    montant?: boolean;
    categorie?: boolean;
    description?: boolean;
    date?: boolean;
    createdAt?: boolean;
    utilisateurId?: boolean;
    produitId?: boolean;
    utilisateur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    produit?: boolean | Prisma.Recette$produitArgs<ExtArgs>;
}, ExtArgs["result"]["recette"]>;
export type RecetteSelectScalar = {
    id?: boolean;
    libelle?: boolean;
    montant?: boolean;
    categorie?: boolean;
    description?: boolean;
    date?: boolean;
    createdAt?: boolean;
    utilisateurId?: boolean;
    produitId?: boolean;
};
export type RecetteOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "libelle" | "montant" | "categorie" | "description" | "date" | "createdAt" | "utilisateurId" | "produitId", ExtArgs["result"]["recette"]>;
export type RecetteInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    utilisateur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    produit?: boolean | Prisma.Recette$produitArgs<ExtArgs>;
};
export type RecetteIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    utilisateur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    produit?: boolean | Prisma.Recette$produitArgs<ExtArgs>;
};
export type RecetteIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    utilisateur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    produit?: boolean | Prisma.Recette$produitArgs<ExtArgs>;
};
export type $RecettePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Recette";
    objects: {
        utilisateur: Prisma.$UtilisateurPayload<ExtArgs>;
        produit: Prisma.$ProduitPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        libelle: string;
        montant: runtime.Decimal;
        categorie: string | null;
        description: string | null;
        date: Date;
        createdAt: Date;
        utilisateurId: string;
        produitId: string | null;
    }, ExtArgs["result"]["recette"]>;
    composites: {};
};
export type RecetteGetPayload<S extends boolean | null | undefined | RecetteDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RecettePayload, S>;
export type RecetteCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RecetteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RecetteCountAggregateInputType | true;
};
export interface RecetteDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Recette'];
        meta: {
            name: 'Recette';
        };
    };
    /**
     * Find zero or one Recette that matches the filter.
     * @param {RecetteFindUniqueArgs} args - Arguments to find a Recette
     * @example
     * // Get one Recette
     * const recette = await prisma.recette.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RecetteFindUniqueArgs>(args: Prisma.SelectSubset<T, RecetteFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RecetteClient<runtime.Types.Result.GetResult<Prisma.$RecettePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Recette that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RecetteFindUniqueOrThrowArgs} args - Arguments to find a Recette
     * @example
     * // Get one Recette
     * const recette = await prisma.recette.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RecetteFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RecetteFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RecetteClient<runtime.Types.Result.GetResult<Prisma.$RecettePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Recette that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecetteFindFirstArgs} args - Arguments to find a Recette
     * @example
     * // Get one Recette
     * const recette = await prisma.recette.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RecetteFindFirstArgs>(args?: Prisma.SelectSubset<T, RecetteFindFirstArgs<ExtArgs>>): Prisma.Prisma__RecetteClient<runtime.Types.Result.GetResult<Prisma.$RecettePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Recette that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecetteFindFirstOrThrowArgs} args - Arguments to find a Recette
     * @example
     * // Get one Recette
     * const recette = await prisma.recette.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RecetteFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RecetteFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RecetteClient<runtime.Types.Result.GetResult<Prisma.$RecettePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Recettes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecetteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Recettes
     * const recettes = await prisma.recette.findMany()
     *
     * // Get first 10 Recettes
     * const recettes = await prisma.recette.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const recetteWithIdOnly = await prisma.recette.findMany({ select: { id: true } })
     *
     */
    findMany<T extends RecetteFindManyArgs>(args?: Prisma.SelectSubset<T, RecetteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecettePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Recette.
     * @param {RecetteCreateArgs} args - Arguments to create a Recette.
     * @example
     * // Create one Recette
     * const Recette = await prisma.recette.create({
     *   data: {
     *     // ... data to create a Recette
     *   }
     * })
     *
     */
    create<T extends RecetteCreateArgs>(args: Prisma.SelectSubset<T, RecetteCreateArgs<ExtArgs>>): Prisma.Prisma__RecetteClient<runtime.Types.Result.GetResult<Prisma.$RecettePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Recettes.
     * @param {RecetteCreateManyArgs} args - Arguments to create many Recettes.
     * @example
     * // Create many Recettes
     * const recette = await prisma.recette.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends RecetteCreateManyArgs>(args?: Prisma.SelectSubset<T, RecetteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Recettes and returns the data saved in the database.
     * @param {RecetteCreateManyAndReturnArgs} args - Arguments to create many Recettes.
     * @example
     * // Create many Recettes
     * const recette = await prisma.recette.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Recettes and only return the `id`
     * const recetteWithIdOnly = await prisma.recette.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends RecetteCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, RecetteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecettePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Recette.
     * @param {RecetteDeleteArgs} args - Arguments to delete one Recette.
     * @example
     * // Delete one Recette
     * const Recette = await prisma.recette.delete({
     *   where: {
     *     // ... filter to delete one Recette
     *   }
     * })
     *
     */
    delete<T extends RecetteDeleteArgs>(args: Prisma.SelectSubset<T, RecetteDeleteArgs<ExtArgs>>): Prisma.Prisma__RecetteClient<runtime.Types.Result.GetResult<Prisma.$RecettePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Recette.
     * @param {RecetteUpdateArgs} args - Arguments to update one Recette.
     * @example
     * // Update one Recette
     * const recette = await prisma.recette.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends RecetteUpdateArgs>(args: Prisma.SelectSubset<T, RecetteUpdateArgs<ExtArgs>>): Prisma.Prisma__RecetteClient<runtime.Types.Result.GetResult<Prisma.$RecettePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Recettes.
     * @param {RecetteDeleteManyArgs} args - Arguments to filter Recettes to delete.
     * @example
     * // Delete a few Recettes
     * const { count } = await prisma.recette.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends RecetteDeleteManyArgs>(args?: Prisma.SelectSubset<T, RecetteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Recettes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecetteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Recettes
     * const recette = await prisma.recette.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends RecetteUpdateManyArgs>(args: Prisma.SelectSubset<T, RecetteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Recettes and returns the data updated in the database.
     * @param {RecetteUpdateManyAndReturnArgs} args - Arguments to update many Recettes.
     * @example
     * // Update many Recettes
     * const recette = await prisma.recette.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Recettes and only return the `id`
     * const recetteWithIdOnly = await prisma.recette.updateManyAndReturn({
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
    updateManyAndReturn<T extends RecetteUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, RecetteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecettePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Recette.
     * @param {RecetteUpsertArgs} args - Arguments to update or create a Recette.
     * @example
     * // Update or create a Recette
     * const recette = await prisma.recette.upsert({
     *   create: {
     *     // ... data to create a Recette
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Recette we want to update
     *   }
     * })
     */
    upsert<T extends RecetteUpsertArgs>(args: Prisma.SelectSubset<T, RecetteUpsertArgs<ExtArgs>>): Prisma.Prisma__RecetteClient<runtime.Types.Result.GetResult<Prisma.$RecettePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Recettes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecetteCountArgs} args - Arguments to filter Recettes to count.
     * @example
     * // Count the number of Recettes
     * const count = await prisma.recette.count({
     *   where: {
     *     // ... the filter for the Recettes we want to count
     *   }
     * })
    **/
    count<T extends RecetteCountArgs>(args?: Prisma.Subset<T, RecetteCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RecetteCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Recette.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecetteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RecetteAggregateArgs>(args: Prisma.Subset<T, RecetteAggregateArgs>): Prisma.PrismaPromise<GetRecetteAggregateType<T>>;
    /**
     * Group by Recette.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecetteGroupByArgs} args - Group by arguments.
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
    groupBy<T extends RecetteGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RecetteGroupByArgs['orderBy'];
    } : {
        orderBy?: RecetteGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RecetteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRecetteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Recette model
     */
    readonly fields: RecetteFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Recette.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__RecetteClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    utilisateur<T extends Prisma.UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UtilisateurDefaultArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    produit<T extends Prisma.Recette$produitArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Recette$produitArgs<ExtArgs>>): Prisma.Prisma__ProduitClient<runtime.Types.Result.GetResult<Prisma.$ProduitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the Recette model
 */
export interface RecetteFieldRefs {
    readonly id: Prisma.FieldRef<"Recette", 'String'>;
    readonly libelle: Prisma.FieldRef<"Recette", 'String'>;
    readonly montant: Prisma.FieldRef<"Recette", 'Decimal'>;
    readonly categorie: Prisma.FieldRef<"Recette", 'String'>;
    readonly description: Prisma.FieldRef<"Recette", 'String'>;
    readonly date: Prisma.FieldRef<"Recette", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"Recette", 'DateTime'>;
    readonly utilisateurId: Prisma.FieldRef<"Recette", 'String'>;
    readonly produitId: Prisma.FieldRef<"Recette", 'String'>;
}
/**
 * Recette findUnique
 */
export type RecetteFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Recette
     */
    select?: Prisma.RecetteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Recette
     */
    omit?: Prisma.RecetteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RecetteInclude<ExtArgs> | null;
    /**
     * Filter, which Recette to fetch.
     */
    where: Prisma.RecetteWhereUniqueInput;
};
/**
 * Recette findUniqueOrThrow
 */
export type RecetteFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Recette
     */
    select?: Prisma.RecetteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Recette
     */
    omit?: Prisma.RecetteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RecetteInclude<ExtArgs> | null;
    /**
     * Filter, which Recette to fetch.
     */
    where: Prisma.RecetteWhereUniqueInput;
};
/**
 * Recette findFirst
 */
export type RecetteFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Recette
     */
    select?: Prisma.RecetteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Recette
     */
    omit?: Prisma.RecetteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RecetteInclude<ExtArgs> | null;
    /**
     * Filter, which Recette to fetch.
     */
    where?: Prisma.RecetteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Recettes to fetch.
     */
    orderBy?: Prisma.RecetteOrderByWithRelationInput | Prisma.RecetteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Recettes.
     */
    cursor?: Prisma.RecetteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Recettes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Recettes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Recettes.
     */
    distinct?: Prisma.RecetteScalarFieldEnum | Prisma.RecetteScalarFieldEnum[];
};
/**
 * Recette findFirstOrThrow
 */
export type RecetteFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Recette
     */
    select?: Prisma.RecetteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Recette
     */
    omit?: Prisma.RecetteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RecetteInclude<ExtArgs> | null;
    /**
     * Filter, which Recette to fetch.
     */
    where?: Prisma.RecetteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Recettes to fetch.
     */
    orderBy?: Prisma.RecetteOrderByWithRelationInput | Prisma.RecetteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Recettes.
     */
    cursor?: Prisma.RecetteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Recettes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Recettes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Recettes.
     */
    distinct?: Prisma.RecetteScalarFieldEnum | Prisma.RecetteScalarFieldEnum[];
};
/**
 * Recette findMany
 */
export type RecetteFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Recette
     */
    select?: Prisma.RecetteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Recette
     */
    omit?: Prisma.RecetteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RecetteInclude<ExtArgs> | null;
    /**
     * Filter, which Recettes to fetch.
     */
    where?: Prisma.RecetteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Recettes to fetch.
     */
    orderBy?: Prisma.RecetteOrderByWithRelationInput | Prisma.RecetteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Recettes.
     */
    cursor?: Prisma.RecetteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Recettes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Recettes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Recettes.
     */
    distinct?: Prisma.RecetteScalarFieldEnum | Prisma.RecetteScalarFieldEnum[];
};
/**
 * Recette create
 */
export type RecetteCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Recette
     */
    select?: Prisma.RecetteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Recette
     */
    omit?: Prisma.RecetteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RecetteInclude<ExtArgs> | null;
    /**
     * The data needed to create a Recette.
     */
    data: Prisma.XOR<Prisma.RecetteCreateInput, Prisma.RecetteUncheckedCreateInput>;
};
/**
 * Recette createMany
 */
export type RecetteCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Recettes.
     */
    data: Prisma.RecetteCreateManyInput | Prisma.RecetteCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Recette createManyAndReturn
 */
export type RecetteCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Recette
     */
    select?: Prisma.RecetteSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Recette
     */
    omit?: Prisma.RecetteOmit<ExtArgs> | null;
    /**
     * The data used to create many Recettes.
     */
    data: Prisma.RecetteCreateManyInput | Prisma.RecetteCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RecetteIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * Recette update
 */
export type RecetteUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Recette
     */
    select?: Prisma.RecetteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Recette
     */
    omit?: Prisma.RecetteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RecetteInclude<ExtArgs> | null;
    /**
     * The data needed to update a Recette.
     */
    data: Prisma.XOR<Prisma.RecetteUpdateInput, Prisma.RecetteUncheckedUpdateInput>;
    /**
     * Choose, which Recette to update.
     */
    where: Prisma.RecetteWhereUniqueInput;
};
/**
 * Recette updateMany
 */
export type RecetteUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Recettes.
     */
    data: Prisma.XOR<Prisma.RecetteUpdateManyMutationInput, Prisma.RecetteUncheckedUpdateManyInput>;
    /**
     * Filter which Recettes to update
     */
    where?: Prisma.RecetteWhereInput;
    /**
     * Limit how many Recettes to update.
     */
    limit?: number;
};
/**
 * Recette updateManyAndReturn
 */
export type RecetteUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Recette
     */
    select?: Prisma.RecetteSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Recette
     */
    omit?: Prisma.RecetteOmit<ExtArgs> | null;
    /**
     * The data used to update Recettes.
     */
    data: Prisma.XOR<Prisma.RecetteUpdateManyMutationInput, Prisma.RecetteUncheckedUpdateManyInput>;
    /**
     * Filter which Recettes to update
     */
    where?: Prisma.RecetteWhereInput;
    /**
     * Limit how many Recettes to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RecetteIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * Recette upsert
 */
export type RecetteUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Recette
     */
    select?: Prisma.RecetteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Recette
     */
    omit?: Prisma.RecetteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RecetteInclude<ExtArgs> | null;
    /**
     * The filter to search for the Recette to update in case it exists.
     */
    where: Prisma.RecetteWhereUniqueInput;
    /**
     * In case the Recette found by the `where` argument doesn't exist, create a new Recette with this data.
     */
    create: Prisma.XOR<Prisma.RecetteCreateInput, Prisma.RecetteUncheckedCreateInput>;
    /**
     * In case the Recette was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.RecetteUpdateInput, Prisma.RecetteUncheckedUpdateInput>;
};
/**
 * Recette delete
 */
export type RecetteDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Recette
     */
    select?: Prisma.RecetteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Recette
     */
    omit?: Prisma.RecetteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RecetteInclude<ExtArgs> | null;
    /**
     * Filter which Recette to delete.
     */
    where: Prisma.RecetteWhereUniqueInput;
};
/**
 * Recette deleteMany
 */
export type RecetteDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Recettes to delete
     */
    where?: Prisma.RecetteWhereInput;
    /**
     * Limit how many Recettes to delete.
     */
    limit?: number;
};
/**
 * Recette.produit
 */
export type Recette$produitArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Produit
     */
    select?: Prisma.ProduitSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Produit
     */
    omit?: Prisma.ProduitOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ProduitInclude<ExtArgs> | null;
    where?: Prisma.ProduitWhereInput;
};
/**
 * Recette without action
 */
export type RecetteDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Recette
     */
    select?: Prisma.RecetteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Recette
     */
    omit?: Prisma.RecetteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RecetteInclude<ExtArgs> | null;
};
//# sourceMappingURL=Recette.d.ts.map