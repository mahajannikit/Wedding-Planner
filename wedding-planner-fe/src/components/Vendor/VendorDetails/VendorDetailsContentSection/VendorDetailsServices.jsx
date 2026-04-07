import { Divider, Stack, Typography } from "@mui/material";
import { generateRandomKey } from "@src/utils/generate.utils";
import { extractDigitAndSuffix, extractServiceName, formatPrice } from "@src/utils/commonFn";
import { styles } from "./vendorDetailsContent.styles";

function ServiceItem({ serviceName, servicePrice = {}, isLast }) {
  return (
    <Stack direction="column" css={styles.serviceItemWrapper} spacing={1}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="p5" textTransform="capitalize" fontWeight={500}>
          {serviceName}
        </Typography>
        <Stack direction="row" alignItems="center">
          <Typography variant="h5">{formatPrice(servicePrice?.digit)}</Typography>
          <Typography variant="p6" color="primary">
            {servicePrice?.suffix}
          </Typography>
        </Stack>
      </Stack>
      {!isLast && <Divider />}
    </Stack>
  );
}

function VendorDetailsServices({ id, services }) {
  return (
    <Stack id={id} direction="column" spacing={2} css={styles.contentItemWrapper}>
      <Typography variant="h4" fontWeight="500">
        Our Specialties
      </Typography>
      <Stack direction="column" spacing={2}>
        {services.map((service, _idx) => (
          <ServiceItem
            key={generateRandomKey(service.createdAt)}
            serviceName={extractServiceName(service?.questionLabel)}
            servicePrice={extractDigitAndSuffix(service?.answer)}
            isLast={services.length - 1 === _idx}
          />
        ))}
      </Stack>
    </Stack>
  );
}

export default VendorDetailsServices;
