import siteConfig from "@/lib/siteConfig";

export function ContactInfo() {
  const { phone, email, address, officeHours } = siteConfig;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900">Phone</h3>
        <a
          href={`tel:${phone.replace(/[^+\d]/g, "")}`}
          className="text-blue-700 hover:underline"
        >
          {phone}
        </a>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900">Email</h3>
        <a
          href={`mailto:${email}`}
          className="text-blue-700 hover:underline"
        >
          {email}
        </a>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900">Address</h3>
        <address className="not-italic text-gray-700">
          {address.street}
          <br />
          {address.city}, {address.state} {address.zip}
        </address>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900">Office Hours</h3>
        <dl className="text-gray-700">
          {officeHours.map((entry) => (
            <div key={entry.days} className="flex gap-2">
              <dt className="font-medium">{entry.days}:</dt>
              <dd>{entry.hours}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
