'use client'

import React, {useEffect, useState, use} from "react";
import {AppSingleFlatPage} from "@/components/AppSingleFlatPage";
import {getFlatBySlug} from "@/api/requests/FlatApi";
import {FlatType} from "@/types/FlatType";

export default function FlatPage({params}: { params: Promise<{ slug: string }> }) {
  const [flat, setFlat] = useState<FlatType>();
  const resolvedParams = use(params);

  useEffect(() => {
    const getFlatData = async () => {
      const response = await getFlatBySlug(resolvedParams.slug);
      setFlat(response);
    };

    getFlatData();
  }, [resolvedParams.slug]);

  return flat && <AppSingleFlatPage {...flat} />
};
