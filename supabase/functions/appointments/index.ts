import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const url = new URL(req.url);
    const action = url.searchParams.get("action");

    // GET - Fetch appointments
    if (req.method === "GET") {
      let query = supabase.from("appointments").select("*");

      // Filter by date
      const date = url.searchParams.get("date");
      if (date) {
        query = query.eq("appointment_date", date);
      }

      // Filter by patient name
      const patientName = url.searchParams.get("patient_name");
      if (patientName) {
        query = query.ilike("patient_name", `%${patientName}%`);
      }

      // Filter by status
      const status = url.searchParams.get("status");
      if (status) {
        query = query.eq("status", status);
      }

      // Order by date and serial number
      query = query.order("appointment_date", { ascending: false })
                   .order("serial_number", { ascending: true });

      const { data, error } = await query;

      if (error) {
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({ success: true, data }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // POST - Create appointment
    if (req.method === "POST") {
      const body = await req.json();
      const { patient_name, patient_age, patient_phone, appointment_date, notes } = body;

      if (!patient_name || !patient_age || !appointment_date) {
        return new Response(
          JSON.stringify({ error: "Patient name, age, and appointment date are required" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // Generate serial number for the date
      const { data: existingAppointments } = await supabase
        .from("appointments")
        .select("serial_number")
        .eq("appointment_date", appointment_date)
        .order("serial_number", { ascending: false })
        .limit(1);

      const serialNumber = (existingAppointments?.[0]?.serial_number || 0) + 1;

      const { data, error } = await supabase
        .from("appointments")
        .insert({
          patient_name,
          patient_age,
          patient_phone: patient_phone || null,
          appointment_date,
          serial_number: serialNumber,
          notes: notes || null,
          status: "pending"
        })
        .select()
        .single();

      if (error) {
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({ success: true, data }),
        { status: 201, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // PUT - Update appointment status
    if (req.method === "PUT") {
      const body = await req.json();
      const { id, status, patient_name, patient_age, patient_phone, notes } = body;

      if (!id) {
        return new Response(
          JSON.stringify({ error: "Appointment ID is required" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      const updateData: Record<string, unknown> = {};
      if (status) updateData.status = status;
      if (patient_name) updateData.patient_name = patient_name;
      if (patient_age) updateData.patient_age = patient_age;
      if (patient_phone !== undefined) updateData.patient_phone = patient_phone;
      if (notes !== undefined) updateData.notes = notes;

      const { data, error } = await supabase
        .from("appointments")
        .update(updateData)
        .eq("id", id)
        .select()
        .single();

      if (error) {
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({ success: true, data }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // DELETE - Delete appointment
    if (req.method === "DELETE") {
      const id = url.searchParams.get("id");

      if (!id) {
        return new Response(
          JSON.stringify({ error: "Appointment ID is required" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      const { error } = await supabase
        .from("appointments")
        .delete()
        .eq("id", id);

      if (error) {
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({ success: true, message: "Appointment deleted" }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Appointments error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
