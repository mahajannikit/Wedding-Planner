import BudgetWeddingContainer from "@src/components/BudgetWedding/BudgetWeddingContainer/BudgetWedding.container";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import { BUDGET_WEDDING_CATEGORIES } from "@src/lib/constants/commonCategory.constants";
import { getAllVendorsByBudget } from "@src/services/api/users.service";
import { wrapper } from "@src/store";
import Head from "next/head";
import React from "react";

export const getServerSideProps = wrapper.getServerSideProps(() => async (context) => {
  // eslint-disable-next-line no-unused-vars
  const { query } = context;
  const { budget } = query;
  const budgetValue = budget ? parseInt(budget, 10) : 0;

  const props = {
    error: null,
    vendorData: null,
  };

  const getVendorsByBudget = Object.keys(BUDGET_WEDDING_CATEGORIES).map((item) =>
    getAllVendorsByBudget({
      queryParams: {
        page: 1,
        limit: 10,
      },
      body: {
        budget: budgetValue,
        category: BUDGET_WEDDING_CATEGORIES[item],
      },
    })
  );

  const responses = await Promise.all(getVendorsByBudget);

  const hasError = responses?.some((response) => response.code === false);

  if (hasError) {
    const errorResponse = responses.find((response) => response.code === false);
    props.error = JSON.stringify(errorResponse);
    return {
      props,
    };
  }

  const vendorData = {};
  const budgetWeddingCatValues = Object.values(BUDGET_WEDDING_CATEGORIES);
  responses.forEach((item, _i) => {
    vendorData[budgetWeddingCatValues[_i]] = item;
  });

  return {
    props: {
      vendorData,
      error: null,
    },
  };
});

function BudgetWeddingPage(props) {
  return (
    <>
      <Head>
        <title>Budget Wedding</title>
      </Head>
      <BudgetWeddingContainer {...props} />
    </>
  );
}

BudgetWeddingPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default BudgetWeddingPage;
